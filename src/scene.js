import { WebGLRenderer, Scene, PerspectiveCamera, TextureLoader, SRGBColorSpace, LinearFilter } from 'three';
import { GroundedSkybox } from 'three/addons/objects/GroundedSkybox.js';

// Real 360° photos (Poly Haven, CC0) projected onto a flat ground, seen from eye height.
const EYE = 1.6;
const RADIUS = 60;
const PANO = `${import.meta.env.BASE_URL}pano/`; // works at / and under a sub-path such as GitHub Pages

export async function createScene(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const loader = new TextureLoader();
  const load = async (url) => {
    const t = await loader.loadAsync(url);
    t.colorSpace = SRGBColorSpace;
    // Panoramas are viewed magnified, so mipmaps only cost memory.
    t.generateMipmaps = false;
    t.minFilter = LinearFilter;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  };

  const [dayLow, nightLow] = await Promise.all([load(`${PANO}day-2048.webp`), load(`${PANO}night-2048.webp`)]);
  const scene = new Scene();
  const day = new GroundedSkybox(dayLow, EYE, RADIUS);
  const night = new GroundedSkybox(nightLow, EYE, RADIUS);
  for (const sky of [day, night]) sky.position.y = EYE;
  scene.add(day, night);
  // Day dims to dusk, then night's lights come up: one photo at a time, never a double exposure.
  const DARK = 0.12;
  const NIGHT = 0.5;
  const ease = (t) => t * t * (3 - 2 * t);

  const camera = new PerspectiveCamera(55, 1, 0.1, RADIUS * 3);
  camera.rotation.order = 'YXZ';

  let state = null;
  let queued = false;
  let paused = false;

  function draw() {
    queued = false;
    if (paused || !state) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const pr = renderer.getPixelRatio();
    if (canvas.width !== Math.floor(w * pr) || canvas.height !== Math.floor(h * pr)) renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 72 : 55;
    camera.updateProjectionMatrix();
    camera.position.set(state.x, EYE, state.z);
    camera.rotation.set(state.pitch, state.yaw, 0);
    const n = Math.min(Math.max(state.night, 0), 1);
    const isNight = n >= 0.5;
    const k = isNight ? ease((n - 0.5) * 2) : 1 - ease(n * 2);
    const sky = isNight ? night : day;
    // The night photo is tonemapped bright; hold it a little under full for a real night feel.
    const top = isNight ? NIGHT : 1;
    sky.material.color.setScalar(DARK + (top - DARK) * k);
    night.visible = isNight;
    day.visible = !isNight;
    renderer.render(scene, camera);
  }
  const request = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  window.addEventListener('resize', request);

  // Swap in sharp versions after first paint; phones keep 4K to spare GPU memory.
  const sharp = innerWidth > 900 && renderer.capabilities.maxTextureSize >= 8192 ? 8192 : 4096;
  for (const [sky, name] of [[day, 'day'], [night, 'night']]) {
    load(`${PANO}${name}-${sharp}.webp`).then((t) => {
      sky.material.map.dispose();
      sky.material.map = t;
      request();
    }).catch(() => {});
  }

  return {
    apply(s) { state = s; request(); },
    setPaused(p) { paused = p; if (!p) request(); },
  };
}
