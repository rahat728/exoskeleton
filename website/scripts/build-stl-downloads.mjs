// Builds STL download ZIPs and the /stl catalog from ../../meshes.
// Run with: bun scripts/build-stl-downloads.mjs
import { readFileSync, writeFileSync, mkdirSync, statSync, symlinkSync, rmSync, readdirSync } from "node:fs";
import { resolve, dirname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const siteRoot = resolve(scriptDir, "..");
const repoRoot = resolve(siteRoot, "..");
const meshesDir = join(repoRoot, "meshes");
const downloadsDir = join(siteRoot, "public", "downloads");
const stageDir = "/tmp/opencode/stl-stage";

const walk = (dir, prefix = "") => {
  const out = [];
  for (const entry of readdirSync(join(dir, prefix), { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...walk(dir, rel));
    else if (/\.stl$/i.test(entry.name)) out.push(rel.split(sep).join("/"));
  }
  return out.sort();
};

const allStl = walk(meshesDir);
const urdfText = readFileSync(join(repoRoot, "urdf", "exoskeleton.urdf"), "utf8");
const urdfRefs = new Set(
  [...urdfText.matchAll(/filename="file:\/\/\/home\/rahat\/exoskeleton\/meshes\/([^"]+)"/g)].map(
    (m) => decodeURIComponent(m[1]).split(sep).join("/")
  )
);

const portableUrdf = urdfText
  .replaceAll("file:///home/rahat/exoskeleton/", "../")
  .replaceAll("%20", " ");

const README = `Active Flex Sensor-Based Assistive Hand Exoskeleton — 3D-printable STL files
Group 05, MTE 4108, KUET (https://rahat728.github.io/exoskeleton/)

Contents
- meshes/            All ${allStl.length} STL parts, preserving the repository folder structure.
  - meshes/BASE.STL, WRIST STARP.STL, THUMB.STL, INDEX.STL, FINGER 2/3/4.STL: 7 root assembly STLs.
  - meshes/fingers/: individual CAD parts for thumb, index, and fingers 2-4 (80 STLs).
  - meshes/urdf_sliced/: phalanx meshes used by the ROS 2 URDF model (20 STLs).
- urdf/exoskeleton-portable.urdf: copy of urdf/exoskeleton.urdf with relative ../meshes/... paths.

Print settings used for the prototype [reported]
- Material: PLA, FDM; 0.2 mm layers, 20-30% infill, 210 C nozzle, 60 C bed.
- Some PLA parts bent and screws loosened under servo vibration; thicker/ribbed sections,
  higher infill in loaded regions, and lock nuts are recommended for a durable build.

Using the URDF
- Keep urdf/exoskeleton-portable.urdf and meshes/ in the same parent folder so ../meshes/... resolves.
- Note: "WRIST STARP.STL" is the original filename (typo preserved to match the URDF).

Project paper: https://rahat728.github.io/exoskeleton/paper/
Paper guide:   https://rahat728.github.io/exoskeleton/paper-guide/
`;

mkdirSync(downloadsDir, { recursive: true });
rmSync(stageDir, { recursive: true, force: true });

const inGroup = (rel, group) => {
  if (group === "assembly") return !rel.includes("/");
  if (group === "finger-cad") return rel.startsWith("fingers/");
  if (group === "urdf-sliced") return rel.startsWith("urdf_sliced/");
  return false;
};

const zip = (outName, files, includePortableUrdf) => {
  const s = join(stageDir, outName.replace(/\.zip$/, ""));
  mkdirSync(join(s, "urdf"), { recursive: true });
  writeFileSync(join(s, "README.txt"), README);
  if (includePortableUrdf) {
    writeFileSync(join(s, "urdf", "exoskeleton-portable.urdf"), portableUrdf);
  }
  for (const f of files) {
    const target = join(s, "meshes", f);
    mkdirSync(dirname(target), { recursive: true });
    symlinkSync(join(meshesDir, f), target);
  }
  const outPath = join(downloadsDir, outName);
  const res = Bun.spawnSync(["zip", "-q", "-r", "-9", outPath, "."], {
    cwd: s,
    stdout: "pipe",
    stderr: "pipe",
  });
  if (res.exitCode !== 0) {
    console.error(res.stderr.toString());
    process.exit(res.exitCode || 1);
  }
  return { count: files.length };
};

const groups = [
  {
    id: "all",
    title: "Complete STL collection",
    description: "Every 3D-printable part in meshes/, keeping the original folder layout, plus README and the portable URDF.",
    zip: "exoskeleton-stl-all.zip",
    files: allStl,
    portableUrdf: true,
  },
  {
    id: "urdf-ready",
    title: "URDF-ready mesh set",
    description: "Only the 82 STL parts referenced by the ROS 2 URDF, plus a URDF copy with relative mesh paths.",
    zip: "stl-urdf-ready.zip",
    files: allStl.filter((f) => urdfRefs.has(f)),
    portableUrdf: true,
  },
  {
    id: "assembly",
    title: "Root assembly STLs",
    description: "Palm base, wrist strap, and the five complete finger assemblies.",
    zip: "stl-assembly.zip",
    files: allStl.filter((f) => inGroup(f, "assembly")),
    portableUrdf: false,
  },
  {
    id: "finger-cad",
    title: "Individual finger CAD parts",
    description: "All thumb, index, and finger 2-4 bridge/linkage/screw STL components.",
    zip: "stl-finger-cad.zip",
    files: allStl.filter((f) => inGroup(f, "finger-cad")),
    portableUrdf: false,
  },
  {
    id: "urdf-sliced",
    title: "URDF phalanx meshes",
    description: "Sliced finger phalanx STLs used by the RViz kinematic model.",
    zip: "stl-urdf-sliced.zip",
    files: allStl.filter((f) => inGroup(f, "urdf-sliced")),
    portableUrdf: false,
  },
];

const previewPathsFor = (groupId, files) => {
  if (groupId === "all" || groupId === "assembly") return files.filter((f) => inGroup(f, "assembly"));
  if (groupId === "urdf-ready")
    return files.filter(
      (f) => f === "BASE.STL" || f === "WRIST STARP.STL" || f.startsWith("fingers/Index/")
    );
  if (groupId === "finger-cad") return files.filter((f) => f.startsWith("fingers/finger 3/"));
  if (groupId === "urdf-sliced") return files;
  return files.slice(0, 24);
};

const previewNotes = {
  all: "Showing the 7 root assembly STLs (complete hand). Download the ZIP for all 107 parts.",
  "urdf-ready": "Showing base, wrist strap, and 17 index-finger URDF parts. Download the ZIP for all 82.",
  "finger-cad": "Showing the 17 individual CAD parts of finger 3. Download the ZIP for all 80.",
};

const built = groups.map((g) => {
  const previewPaths = previewPathsFor(g.id, g.files);
  return {
    id: g.id,
    title: g.title,
    description: g.description,
    zip: `/downloads/${g.zip}`,
    fileCount: zip(g.zip, g.files, g.portableUrdf).count,
    sizeBytes: statSync(join(downloadsDir, g.zip)).size,
    previewPaths,
    previewNote:
      previewNotes[g.id] ||
      `Previewing all ${previewPaths.length} STL parts in this group.`,
  };
});

const primaryGroup = (rel) => {
  if (!rel.includes("/")) return "assembly";
  if (rel.startsWith("fingers/")) return "finger-cad";
  return "urdf-sliced";
};

const catalog = {
  groups: built,
  files: allStl.map((rel) => {
    const group = primaryGroup(rel);
    return {
      path: rel.replace(/^meshes\//, ""),
      group,
      zip: built.find((g) => g.id === group).zip,
      sizeBytes: statSync(join(meshesDir, rel)).size,
      inUrdf: urdfRefs.has(rel),
    };
  }),
};

writeFileSync(
  join(siteRoot, "src", "lib", "stlCatalog.js"),
  `// Generated by scripts/build-stl-downloads.mjs from ../../meshes and urdf/exoskeleton.urdf.\n` +
    `export const STL_GROUPS = ${JSON.stringify(catalog.groups, null, 2)};\n\n` +
    `export const STL_FILES = ${JSON.stringify(catalog.files, null, 2)};\n`
);
console.log(
  `Built ${built.length} ZIPs and catalog for ${allStl.length} STL files (${urdfRefs.size} URDF-referenced).`
);
