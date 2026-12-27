# Project Website — Flex-Sensor Hand Exoskeleton

Next.js 14 static-export website for Group 05 (MTE 4108, KUET).

## Local development

```bash
cd website
bun install       # or npm install
bun run dev       # http://localhost:3000
```

## Build (GitHub Pages)

```bash
cd website
NEXT_PUBLIC_BASE_PATH=/exoskeleton bun run build
```

The static site is generated in `website/out`. GitHub Actions builds and publishes it automatically on push to `main` (`.github/workflows/deploy.yml`).

To preview the production build locally with the base path:

```bash
NEXT_PUBLIC_BASE_PATH=/exoskeleton bun run build
bunx serve out -l 3000
```

## Pages

- `/` — overview, architecture, status
- `/design` — SolidWorks CAD and 3D-printed prototype gallery
- `/electronics` — components, wiring, control modes, cost
- `/simulation` — ROS 2 / RViz URDF model and hardware bridge
- `/results` — demo videos, calibration, response time, feasibility
- `/team` — course, supervisors, members, downloads

Assets live in `website/public/{images,videos,docs}`. Report PDFs and demo videos are copied from the project's final report and presentations.
