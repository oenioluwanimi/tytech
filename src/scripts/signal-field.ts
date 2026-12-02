/**
 * Signal Field: a full-bleed WebGL backdrop of instanced rods that breathe in
 * a slow radial pulse, tinted with the TY Tech mark gradient
 * (magenta → coral → amber), fading into violet-black with distance.
 *
 * Returns a dispose function. The field pauses when off-screen or when the tab
 * is hidden, and renders a single static frame under reduced motion.
 */
import {
  ACESFilmicToneMapping,
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  Fog,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';

interface Options {
  background?: string;
  colors?: [string, string, string];
  cols?: number;
  rows?: number;
}

export function mountSignalField(canvas: HTMLCanvasElement, options: Options = {}): () => void {
  const {
    background = '#110e16',
    colors = ['#a62a6e', '#d2475c', '#ef9a3a'],
    cols = 60,
    rows = 34,
  } = options;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new Scene();
  const bg = new Color(background);
  scene.background = bg;
  scene.fog = new Fog(bg, 10, 30);

  const camera = new PerspectiveCamera(38, 1, 0.1, 80);
  const cameraBase = { x: 0, y: 5.2, z: 13 };
  camera.position.set(cameraBase.x, cameraBase.y, cameraBase.z);

  scene.add(new AmbientLight(0xffffff, 0.35));
  const key = new DirectionalLight(0xfff1dc, 2.1);
  key.position.set(-6, 10, 6);
  scene.add(key);
  const rim = new DirectionalLight(0x7a4fd0, 1.4);
  rim.position.set(8, 3, -10);
  scene.add(rim);

  // ---- Instanced rods ------------------------------------------------------
  const spacing = 0.42;
  const count = cols * rows;
  const geometry = new BoxGeometry(0.11, 1, 0.11);
  geometry.translate(0, 0.5, 0); // grow from the floor up
  const material = new MeshStandardMaterial({ roughness: 0.42, metalness: 0.35 });
  const mesh = new InstancedMesh(geometry, material, count);
  scene.add(mesh);

  const palette = colors.map((c) => new Color(c));
  const violet = new Color('#3a1f63');
  const tmp = new Color();
  const dummy = new Object3D();
  const cells: Array<{ x: number; z: number; d: number; seed: number }> = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c - (cols - 1) / 2) * spacing;
      const z = -r * spacing + 2;
      const seed = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
      cells.push({ x, z, d: Math.hypot(x * 0.8, z + 4), seed: seed - Math.floor(seed) });

      // Colour sweeps across the mark gradient left→right, cooling to violet with depth.
      const u = c / (cols - 1);
      const a = u < 0.5 ? palette[0] : palette[1];
      const b = u < 0.5 ? palette[1] : palette[2];
      tmp.copy(a).lerp(b, u < 0.5 ? u * 2 : (u - 0.5) * 2);
      tmp.lerp(violet, Math.min(1, r / rows) * 0.65);
      mesh.setColorAt(c + r * cols, tmp);
    }
  }
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

  function layout(time: number) {
    const breath = 0.78 + 0.22 * Math.sin(time * 0.35);
    for (let i = 0; i < count; i++) {
      const cell = cells[i]!;
      const wave = Math.sin(cell.d * 0.62 - time * 0.9) * 0.5 + 0.5;
      const ripple = Math.sin(cell.x * 0.35 + time * 0.4 + cell.seed * 6.28) * 0.5 + 0.5;
      const height = 0.06 + (wave * wave * 1.5 + ripple * 0.35) * breath * (0.35 + cell.seed * 0.65);
      dummy.position.set(cell.x, -1.2, cell.z);
      dummy.scale.set(1, height, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  // ---- Sizing --------------------------------------------------------------
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Pull back on narrow screens so the field still fills the frame.
    camera.position.z = cameraBase.z + (w < 700 ? 4 : 0);
    camera.updateProjectionMatrix();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  // ---- Pointer drift (subtle) ----------------------------------------------
  const pointer = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  // ---- Loop ----------------------------------------------------------------
  let frame = 0;
  let running = false;
  let elapsed = 0;
  let last = performance.now();

  const render = () => {
    camera.lookAt(0, -0.6, -5);
    renderer.render(scene, camera);
  };

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    elapsed += dt;
    layout(elapsed);
    camera.position.x += (cameraBase.x + pointer.x * 0.9 - camera.position.x) * 0.035;
    camera.position.y += (cameraBase.y - pointer.y * 0.45 - camera.position.y) * 0.035;
    render();
    frame = requestAnimationFrame(tick);
  };

  const start = () => {
    if (running || reduce) return;
    running = true;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  if (reduce) {
    layout(2.4);
    render();
  } else {
    window.addEventListener('pointermove', onPointer, { passive: true });
  }

  const visibility = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? start() : stop()));
  visibility.observe(canvas);
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);

  return () => {
    stop();
    visibility.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', onVisibility);
    geometry.dispose();
    material.dispose();
    mesh.dispose();
    renderer.dispose();
  };
}
