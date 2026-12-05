# VOID — independent Alche-inspired experience
Original fictional brand, procedural artwork and synthesized optional audio. No original site code or media included.

## Run
Node 20+ recommended. Run `npm install`, `npm run dev`, then visit http://localhost:3000. For production run `npm run typecheck` and `npm run build`, then `npm start`. No secrets or backend needed.

## Controls
Move the pointer to tilt the extruded logo and camera. Scroll to move through the spatial gallery; drag horizontally to offset the gallery. Click a screen or the accessible project links to open fictional project pages. Sound is opt-in. Reduced motion and missing WebGL2 use a static fallback. Change projects in components/projects.ts, palette in globals.css, and geometry/shaders in components/three/Scene.tsx.

## Verification / limitations
The public reference HTML and third-party description were inspected, but live interactive screenshots were not available. This is a creative approximation rather than measured parity. Network/DNS restrictions prevented npm installation and production build or browser tests in the authoring environment. Run the commands above before deploying. The scene has procedural canvas textures rather than video or GLTF assets; no asset progress preloader, magnetic UI, full route transition system, or verified 60 FPS. Touch scrolling and mobile layout are provided but touch drag and device behavior require testing. Contact details are intentionally placeholders.
