/**
 * The 3D view in ModelViewer.astro. Kept in its own file so that three.js is
 * only downloaded when the view comes near the screen.
 */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

/** Where the model is seen from at first: [angle around it, angle above it], in radians */
const START: [number, number] = [-0.62, 0.3];

const MOVE_MS = 600;

export async function mountViewer(root: HTMLElement): Promise<void> {
  const stage = root.querySelector<HTMLElement>("[data-stage]")!;
  const viewButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-view]")];
  const spinButton = root.querySelector<HTMLButtonElement>("[data-spin]")!;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const loader = new GLTFLoader();
  const loaded = new Map<string, THREE.Group>();
  const load = async (src: string) => {
    if (!loaded.has(src)) loaded.set(src, (await loader.loadAsync(src)).scene);
    return loaded.get(src)!;
  };
  let model = await load(root.dataset.src!);

  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#d9dcdf");
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.62;
  scene.add(model);

  const camera = new THREE.PerspectiveCamera(28, 1, 15, 800);
  const light = new THREE.DirectionalLight("#ffffff", 0.75);
  light.position.set(-40, 60, 80);
  camera.add(light);
  scene.add(camera);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.enableZoom = false; // the wheel must keep scrolling the page
  controls.autoRotateSpeed = 1.6;
  // Sideways swipes turn the model, up and down still scrolls the page
  renderer.domElement.style.touchAction = "pan-y";

  /** The distance at which the model fits while it turns, whatever the shape of the box.
   *  A long, low model may come closer: it only gets tall when seen from far above its end. */
  const size = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3()).divideScalar(2);
  const wide = Math.hypot(size.x, size.z);
  const tall = Math.min(size.length(), size.y + wide * 0.6);
  const fitDistance = () => {
    const half = THREE.MathUtils.degToRad(camera.fov / 2);
    return Math.max(tall / Math.sin(half), wide / Math.sin(Math.atan(Math.tan(half) * camera.aspect)));
  };

  const place = (around: number, above: number) => {
    const d = fitDistance();
    camera.position.set(
      d * Math.sin(around) * Math.cos(above),
      d * Math.sin(above),
      d * Math.cos(around) * Math.cos(above),
    );
  };

  const currentAngles = (): [number, number] => {
    const s = new THREE.Spherical().setFromVector3(camera.position);
    return [s.theta, Math.PI / 2 - s.phi];
  };

  let move: { from: [number, number]; to: [number, number]; start: number } | null = null;

  const setSpin = (on: boolean) => {
    controls.autoRotate = on;
    spinButton.setAttribute("aria-pressed", String(on));
  };

  const show = (around: number, above: number) => {
    setSpin(false);
    if (reducedMotion) {
      move = null;
      place(around, above);
      return;
    }
    const from = currentAngles();
    const turn = around - from[0];
    // Turn the short way round
    move = { from, to: [from[0] + Math.atan2(Math.sin(turn), Math.cos(turn)), above], start: performance.now() };
  };

  // Another version: swap the model and keep the angle
  const swap = async () => {
    const src = root.dataset.src!;
    const next = await load(src);
    if (src !== root.dataset.src) return; // the visitor has chosen another one meanwhile
    scene.remove(model);
    model = next;
    scene.add(model);
  };
  root.addEventListener("versionchange", () => void swap().catch(console.error));

  viewButtons.forEach((b) =>
    b.addEventListener("click", () =>
      show(THREE.MathUtils.degToRad(Number(b.dataset.turn)), THREE.MathUtils.degToRad(Number(b.dataset.tilt))),
    ),
  );
  spinButton.addEventListener("click", () => {
    move = null;
    setSpin(!controls.autoRotate);
  });
  controls.addEventListener("start", () => {
    move = null;
    setSpin(false);
  });

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = stage;
    if (!w || !h) return;
    const angles = currentAngles();
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    place(...angles);
  };

  place(...START);
  stage.append(renderer.domElement);
  resize();
  new ResizeObserver(resize).observe(stage);
  setSpin(!reducedMotion);

  let last = performance.now();
  const draw = () => {
    if (root.hasAttribute("data-overview")) return; // hidden behind the picture of all versions
    const now = performance.now();
    const seconds = Math.min((now - last) / 1000, 0.1);
    last = now;
    if (move) {
      const t = Math.min((now - move.start) / MOVE_MS, 1);
      const eased = 1 - (1 - t) ** 3;
      place(
        move.from[0] + (move.to[0] - move.from[0]) * eased,
        move.from[1] + (move.to[1] - move.from[1]) * eased,
      );
      if (t === 1) move = null;
    }
    controls.update(seconds);
    renderer.render(scene, camera);
  };

  // Draw only while the view is on screen
  new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? draw : null);
  }).observe(stage);

  await swap(); // a version may have been chosen while the first one was loading
  draw();
  root.dataset.ready = "";
}
