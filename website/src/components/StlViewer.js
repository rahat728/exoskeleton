"use client";
import { useEffect, useRef, useState } from "react";

const zipCache = new Map();

async function getZip(url) {
  if (!zipCache.has(url)) {
    zipCache.set(
      url,
      (async () => {
        const { unzipSync } = await import("fflate");
        const res = await fetch(url);
        if (!res.ok) throw new Error(`ZIP download failed (${res.status})`);
        return unzipSync(new Uint8Array(await res.arrayBuffer()));
      })()
    );
  }
  return zipCache.get(url);
}

async function readStl(entries, zipUrl, path) {
  let data = entries[`meshes/${path}`];
  if (!data) {
    const allZip = zipUrl.replace(/\/downloads\/[^/]+$/, "/downloads/exoskeleton-stl-all.zip");
    if (allZip !== zipUrl) data = (await getZip(allZip))[`meshes/${path}`];
  }
  return data || null;
}

const COLORS = [0xf2b134, 0x4db6ac, 0x5c9ce6, 0xe07a5f, 0x9b8bd4, 0x8bc34a, 0xe57390];

export default function StlViewer({ preview, onClose }) {
  const hostRef = useRef(null);
  const stateRef = useRef(null);
  const wireframeRef = useRef(false);
  const [wireframe, setWireframe] = useState(false);
  const [resetTick, setResetTick] = useState(0);
  const [info, setInfo] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!preview) return;
    let cancelled = false;
    let cleanup = null;
    setLoading(true);
    setError("");
    setInfo(null);

    (async () => {
      const THREE = await import("three");
      const { STLLoader } = await import("three/examples/jsm/loaders/STLLoader.js");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      const entries = await getZip(preview.zip);
      if (cancelled) return;

      const loader = new STLLoader();
      const group = new THREE.Group();
      const materials = [];
      let triangles = 0;
      let missing = 0;
      const box = new THREE.Box3();

      for (let i = 0; i < preview.paths.length; i++) {
        const path = preview.paths[i];
        const data = await readStl(entries, preview.zip, path);
        if (!data) {
          missing++;
          continue;
        }
        const buf = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength);
        const geometry = loader.parse(buf);
        // Some CAD exports (e.g. urdf_sliced/*.STL) store zero facet normals; recompute from vertices.
        geometry.computeVertexNormals();
        geometry.computeBoundingBox();
        box.union(geometry.boundingBox);
        const material = new THREE.MeshStandardMaterial({
          color: preview.paths.length > 1 ? COLORS[i % COLORS.length] : 0xe7ecf0,
          metalness: 0.08,
          roughness: 0.55,
          side: THREE.DoubleSide,
          wireframe: wireframeRef.current,
        });
        materials.push(material);
        group.add(new THREE.Mesh(geometry, material));
        triangles += geometry.attributes.position.count / 3;
      }

      if (!group.children.length) throw new Error("No STL data found in the selected ZIP.");

      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 100 / maxDim;
      // STL coordinates: Z-up for these CAD exports -> rotate into Three.js Y-up space.
      group.scale.setScalar(scale);
      group.position.copy(center).multiplyScalar(-scale);
      const pivot = new THREE.Group();
      pivot.rotation.x = -Math.PI / 2;
      pivot.add(group);

      const host = hostRef.current;
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x1b222a);
      scene.add(pivot);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 1.6));
      const key = new THREE.DirectionalLight(0xffffff, 1.5);
      key.position.set(160, 220, 180);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0xbcd8ff, 0.7);
      fill.position.set(-180, 90, -140);
      scene.add(fill);
      const grid = new THREE.GridHelper(200, 20, 0x556677, 0x333e49);
      grid.position.y = -55;
      scene.add(grid);

      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 5000);
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.domElement.className = "stl-canvas";
      host.appendChild(renderer.domElement);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;

      const fit = () => {
        pivot.updateMatrixWorld(true);
        const sphere = new THREE.Box3().setFromObject(pivot).getBoundingSphere(new THREE.Sphere());
        const dist = (sphere.radius || 60) / Math.sin((camera.fov * Math.PI) / 360) * 1.15;
        camera.position.set(0.72, 0.42, 0.82).normalize().multiplyScalar(dist);
        controls.target.set(0, 0, 0);
        controls.update();
      };
      const resize = () => {
        const w = host.clientWidth || 600;
        const h = host.clientHeight || 460;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      resize();
      fit();

      const ro = new ResizeObserver(resize);
      ro.observe(host);
      let raf = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        controls.update();
        renderer.render(scene, camera);
      };
      tick();

      stateRef.current = { materials, fit, renderer, controls, ro, cancel: () => cancelAnimationFrame(raf) };
      setInfo({
        shown: group.children.length,
        requested: preview.paths.length,
        missing,
        triangles: Math.round(triangles),
        dimensions: [size.x, size.y, size.z].map((v) => Math.round(v)).join(" x "),
      });
      setLoading(false);
      cleanup = () => {
        ro.disconnect();
        cancelAnimationFrame(raf);
        controls.dispose();
        group.traverse((o) => o.geometry?.dispose());
        materials.forEach((m) => m.dispose());
        renderer.dispose();
        renderer.domElement.remove();
        stateRef.current = null;
      };
    })().catch((e) => {
      if (!cancelled) {
        setError(String(e.message || e));
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
      if (cleanup) cleanup();
    };
    // preview is a memoized object in the parent; wireframe/reset are applied separately.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview]);

  useEffect(() => {
    wireframeRef.current = wireframe;
    stateRef.current?.materials.forEach((m) => { m.wireframe = wireframe; });
  }, [wireframe]);

  useEffect(() => {
    stateRef.current?.fit();
  }, [resetTick]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!preview) return null;

  return (
    <div className="stl-modal" role="dialog" aria-modal="true" aria-label={preview.title}>
      <div className="stl-modal-panel">
        <div className="stl-modal-head">
          <div>
            <strong>3D Preview</strong>
            <span>{preview.title}</span>
          </div>
          <div className="stl-modal-actions">
            <button type="button" className="stl-chip" onClick={() => setWireframe((w) => !w)}>
              {wireframe ? "Solid" : "Wireframe"}
            </button>
            <button type="button" className="stl-chip" onClick={() => setResetTick((t) => t + 1)}>
              Reset view
            </button>
            <a className="stl-chip" href={preview.zip} download>
              Download ZIP
            </a>
            <button type="button" className="stl-chip" onClick={onClose} aria-label="Close preview">
              Close ✕
            </button>
          </div>
        </div>
        <div className="stl-canvas-host" ref={hostRef}>
          {loading ? <p className="stl-canvas-msg">Loading STL from ZIP…</p> : null}
          {error ? <p className="stl-canvas-msg">Unable to preview: {error}</p> : null}
        </div>
        <div className="stl-modal-foot">
          <span>
            {info
              ? `${info.shown} / ${info.requested} STL part${info.requested > 1 ? "s" : ""} · ${info.triangles.toLocaleString()} triangles · bounding box ~${info.dimensions} (CAD units)${info.missing ? ` · ${info.missing} missing` : ""}${preview.note ? ` · ${preview.note}` : ""}`
              : "Drag to rotate · scroll to zoom · right-drag to pan"}
          </span>
          {info ? <span>Drag to rotate · scroll to zoom · right-drag to pan</span> : null}
        </div>
      </div>
    </div>
  );
}
