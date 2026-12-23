import * as THREE from "three";
import { scene as shared } from "@/lib/scene";
import { logoRibbons, question, serviceModels, type Skin } from "./objects";

// The 3D stage behind the homepage: a few solid objects, each drawn exactly over an empty element marked
// data-stage="name", so it scrolls with the page. Nothing is drawn while none of them is on screen.
//
// - "hero" and "contact" share the logo, which turns and comes apart as the hero scrolls away and locks
//   back together at the contact section. Drag any empty part of those sections to spin it.
// - "services" shows one object per service.
// - "faq" is a question mark.

const FOV = 30;
const CAM_Z = 12;
const VIEW_H = 2 * CAM_Z * Math.tan((FOV * Math.PI) / 360); // world height of the screen at z = 0
const { clamp, damp, smoothstep } = THREE.MathUtils;
const outBack = (x: number) => 1 + 2.1 * (x - 1) ** 3 + 1.1 * (x - 1) ** 2;

export async function createStage(canvas: HTMLCanvasElement, onGiveUp: () => void) {
  const small = window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  let ratio = Math.min(window.devicePixelRatio, small ? 1.5 : 2);

  const world = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 40);
  camera.position.z = CAM_Z;

  /* ---------- light: a dark room with a few soft lamps, reflected in the metal ---------- */
  const room = new THREE.Scene();
  room.background = new THREE.Color(0.3, 0.3, 0.31); // enough fill that dark faces stand off the page
  const lampGeo = new THREE.PlaneGeometry(1, 1);
  const lamp = (color: number, power: number, pos: [number, number, number], w: number, h: number) => {
    const m = new THREE.Mesh(
      lampGeo,
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(...pos);
    m.scale.set(w, h, 1);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  lamp(0xfffcf7, 9, [-6, 5, 3], 2, 9);
  lamp(0xfffcf7, 7, [6, 6, -1], 8, 1.4);
  lamp(0xffe3d8, 5, [7, -2, 4], 1.4, 8);
  lamp(0xfffcf7, 1.6, [0, 3, 9], 10, 3);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(room, 0.03);
  pmrem.dispose();
  room.traverse((o) => o instanceof THREE.Mesh && (o.material as THREE.Material).dispose());
  lampGeo.dispose();
  world.environment = env.texture;

  const skin: Skin = {
    face: new THREE.MeshStandardMaterial({ color: 0x66666b, metalness: 0.75, roughness: 0.42 }),
    edge: new THREE.MeshStandardMaterial({ color: 0xf0683f, metalness: 0.1, roughness: 0.4, emissive: 0xf0683f, emissiveIntensity: 0.25 }),
  };

  /* ---------- objects ---------- */
  const logo = new THREE.Group();
  const ribbons = logoRibbons(skin);
  logo.add(...ribbons);
  // Where each ribbon flies in from on load: position, then turn.
  const entry = [
    { p: [-1.5, 1.1, 1.6], r: [2.2, -2.6, 1.2] },
    { p: [1.6, -1.2, -2.6], r: [-2.4, 2.8, -1.4] },
  ];
  const models = serviceModels(skin);
  const services = new THREE.Group();
  services.add(...models.map((m) => m.group));
  const mark = question(skin);
  world.add(logo, services, mark);

  /* ---------- page ---------- */
  let vw = 1;
  let vh = 1;
  const resize = () => {
    vw = canvas.clientWidth || window.innerWidth;
    vh = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(ratio);
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / vh;
    camera.updateProjectionMatrix();
    renderer.render(world, camera);
  };
  resize();

  const spots = new Map<string, HTMLElement>();
  // The rectangle to draw in, or null while it's hidden or off screen.
  const spot = (name: string) => {
    let el = spots.get(name);
    if (!el?.isConnected) {
      el = document.querySelector<HTMLElement>(`[data-stage="${name}"]`) ?? undefined;
      if (!el) return null;
      spots.set(name, el);
    }
    const b = el.getBoundingClientRect();
    return b.width && b.bottom > -b.height * 0.5 && b.top < vh + b.height * 0.5 ? b : null;
  };
  const put = (o: THREE.Object3D, b: DOMRect, scale = 1) => {
    o.position.set(
      ((b.left + b.width / 2) / vw - 0.5) * VIEW_H * camera.aspect,
      -((b.top + b.height / 2) / vh - 0.5) * VIEW_H,
      0,
    );
    o.scale.setScalar((Math.min(b.width, b.height) / vh) * VIEW_H * scale);
  };

  /* ---------- pointer ---------- */
  const pointer = { x: 0, y: 0 };
  const lean = { x: 0, y: 0 };
  let drag = false;
  let twist = 0; // spin speed from dragging
  let twisted = 0;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = (e.clientX / vw) * 2 - 1;
    pointer.y = (e.clientY / vh) * 2 - 1;
    if (drag) twist = clamp(e.movementX * 0.55, -10, 10);
  };
  const onDown = (e: PointerEvent) => {
    const t = e.target as Element | null;
    if (e.pointerType !== "mouse" || e.button || !t?.closest("#top, #contact") || t.closest("a, button, h1, h2, p, dl, figure, [data-cursor]")) return;
    drag = true;
    document.documentElement.style.userSelect = "none";
  };
  const onUp = () => {
    if (!drag) return;
    drag = false;
    document.documentElement.style.userSelect = "";
  };
  const onOut = () => (pointer.x = pointer.y = 0);

  /* ---------- each frame ---------- */
  const hero = document.getElementById("top");
  let time = 0;
  let intro = 0;
  let shown = -1; // the service object on display
  let grow = 0; // 0 hidden, 1 full size
  let drawn = true;

  const update = (dt: number) => {
    const sway = Math.sin(time * 0.55) * 0.3;
    const nod = Math.sin(time * 0.37) * 0.08;

    const top = spot("hero");
    const end = top ? null : spot("contact");
    const at = top ?? end;
    logo.visible = !!at;
    if (at) {
      // How far apart the ribbons are: 0 locked, 1 fully parted.
      let apart = 0;
      let turn = 0;
      if (top && hero) {
        const b = hero.getBoundingClientRect();
        const p = clamp(-b.top / Math.max(b.height - vh, vh * 0.8), 0, 1);
        apart = smoothstep(p, 0.05, 1);
        turn = p * Math.PI * 1.1;
      } else {
        apart = smoothstep(at.top + at.height / 2, vh * 0.74, vh * 1.15);
        turn = -apart * Math.PI * 0.9;
      }
      put(logo, at, 0.86 - (top ? apart * 0.2 : 0));
      logo.rotation.set(nod + lean.y * 0.3, sway + lean.x * 0.5 + turn + twisted, 0);
      intro = Math.min(1, intro + dt / 1.8);
      ribbons.forEach((m, i) => {
        const k = 1 - outBack(clamp(intro * 1.12 - i * 0.12, 0, 1));
        const side = i ? 1 : -1;
        const { p, r } = entry[i];
        m.position.set(p[0] * k + side * apart * 0.34, p[1] * k - side * apart * 0.12, p[2] * k + side * apart * 0.3);
        m.rotation.set(r[0] * k, r[1] * k + side * apart * 0.5, r[2] * k + side * apart * 0.35);
      });
    }

    const ring = spot("services");
    services.visible = !!ring;
    if (ring) {
      const want = shared.service % models.length;
      if (shown < 0) shown = want;
      // The old object shrinks away on a turn, then the new one grows in.
      grow = want === shown ? Math.min(1, grow + dt / 0.55) : Math.max(0, grow - dt / 0.16);
      if (!grow) shown = want;
      const size = want === shown ? outBack(grow) : grow;
      put(services, ring, Math.max(size * 0.84, 0.001));
      services.rotation.set(0.2 + nod + lean.y * 0.3, -0.35 + sway * 1.3 + lean.x * 0.5 + (1 - size) * 2.4, 0);
      models.forEach((m, i) => (m.group.visible = i === shown));
      models[shown].move?.(time);
    } else grow = 0;

    const q = spot("faq");
    mark.visible = !!q;
    if (q) {
      put(mark, q);
      mark.rotation.set(nod + lean.y * 0.3, sway * 1.6 + lean.x * 0.6, 0.06);
    }
    return logo.visible || services.visible || mark.visible;
  };

  // If the machine can't keep up: fewer pixels first, then back to the flat page.
  let slow = 0;
  let counted = 0;
  const govern = (ms: number) => {
    if (ms > 250 || intro < 1) return; // a tab switch or background page, not a slow machine
    slow += ms;
    if (++counted < 60) return;
    const mean = slow / counted;
    slow = counted = 0;
    if (mean < 24) return;
    if (ratio > 1) {
      ratio = 1;
      resize();
    } else if (mean > 40) onGiveUp();
  };

  let raf = 0;
  let last = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const ms = last ? now - last : 16;
    last = now;
    const dt = Math.min(ms / 1000, 0.05);
    time += dt;
    lean.x = damp(lean.x, pointer.x, 4, dt);
    lean.y = damp(lean.y, pointer.y, 4, dt);
    twist = damp(twist, 0, drag ? 9 : 1.4, dt);
    twisted += twist * dt;
    // Once a spin dies down, settle on the nearest whole turn so the logo faces you again.
    if (!drag && Math.abs(twist) < 0.25) twisted = damp(twisted, Math.round(twisted / (Math.PI * 2)) * Math.PI * 2, 1.6, dt);

    const any = update(dt);
    if (any) govern(ms);
    if (any || drawn) renderer.render(world, camera); // one last empty frame clears the canvas
    drawn = any;
  };

  const onVisible = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (!document.hidden) raf = requestAnimationFrame(frame);
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    onGiveUp();
  };

  // Compile before the first frame so the entrance doesn't hitch.
  await renderer.compileAsync(world, camera);

  const sizer = new ResizeObserver(resize); // watches the canvas itself, so it always measures the settled size
  sizer.observe(canvas);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  document.documentElement.addEventListener("pointerleave", onOut);
  document.addEventListener("visibilitychange", onVisible);
  canvas.addEventListener("webglcontextlost", onLost);
  onVisible();

  return () => {
    cancelAnimationFrame(raf);
    onUp();
    sizer.disconnect();
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
    document.documentElement.removeEventListener("pointerleave", onOut);
    document.removeEventListener("visibilitychange", onVisible);
    canvas.removeEventListener("webglcontextlost", onLost);
    world.traverse((o) => o instanceof THREE.Mesh && (o.geometry as THREE.BufferGeometry).dispose());
    skin.face.dispose();
    skin.edge.dispose();
    env.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
