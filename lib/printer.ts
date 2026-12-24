import {
  BufferAttribute, BackSide, BoxGeometry, BufferGeometry, CanvasTexture, CircleGeometry, CylinderGeometry,
  DirectionalLight, DoubleSide, FrontSide, Group, HemisphereLight, Mesh, MeshStandardMaterial,
  PCFSoftShadowMap, PerspectiveCamera, PlaneGeometry, Scene, ShadowMaterial, SRGBColorSpace, Vector3, WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { barcode, jobs, projects } from "./work";

const INK = "#15143a", PAPER = "#f4f5f1", CANARY = "#ffd92e", PINK = "#ff8fb8";
const W = 1.55, L = 7.75, SEG = 150; // paper width, full length, segments along the length
const INTRO_FEED = 3.38; // paper showing once the first print stops
const BLANK_STEP = 0.6, BLANK_MAX = 3.6; // blank paper per press of the pink button, and the most before it tears
const STUB = 0.25; // what still pokes out of the slot after a cut
const TEX_W = 768, TEX_H = Math.round((TEX_W * L) / W);
const TEX_SCALE = 1.5; // extra texture pixels for high-density screens

/** Draws the whole receipt. Also used as a flat fallback when WebGL is missing. */
function drawReceipt(canvas: HTMLCanvasElement, copy: number) {
  const css = getComputedStyle(document.documentElement);
  const mono = css.getPropertyValue("--font-mono"), display = css.getPropertyValue("--font-display");
  canvas.width = TEX_W * TEX_SCALE;
  canvas.height = TEX_H * TEX_SCALE;
  const c = canvas.getContext("2d")!;
  c.scale(TEX_SCALE, TEX_SCALE);
  c.fillStyle = PAPER;
  c.fillRect(0, 0, TEX_W, TEX_H);
  c.fillStyle = "#07061c"; // darker than --ink: the scene lights lift it
  const m = 56;
  let y = 330; // blank leader: this part curls away
  const row = (l: string, r = "", size = 32, weight = 600) => {
    c.font = `${weight} ${size}px ${mono}`;
    c.textAlign = "left";
    c.fillText(l, m, y, TEX_W - m * 2); // a long line condenses to fit
    c.textAlign = "right";
    c.fillText(r, TEX_W - m, y);
    y += size * 1.65;
  };
  const rule = () => {
    for (let x = m; x < TEX_W - m; x += 18) c.fillRect(x, y - 14, 10, 3);
    y += 34;
  };
  const big = (t: string) => {
    c.font = `900 100px ${display}`;
    c.textAlign = "left";
    const k = (TEX_W - m * 2) / c.measureText(t).width; // stretched to the full measure
    c.save();
    c.translate(m, y);
    c.scale(k, 1.55);
    c.fillText(t, 0, 0);
    c.restore();
    y += 136;
  };
  y += 60;
  big("AADITYA");
  big("MOHAN");
  y -= 40;
  row("Full-stack engineer", "Noida, IN");
  const now = new Date();
  row(now.toLocaleDateString("en-GB"), now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
  rule();
  for (const j of jobs) {
    row(j.company, j.period, 34, 800);
    j.items.slice(0, 3).forEach((i) => row(i.title, "", 28));
    y += 14;
  }
  rule();
  for (const p of projects) row(p.name, "demo" in p ? "Live demo" : "");
  rule();
  row("Jobs", String(jobs.length), 34, 800);
  row("Projects", String(projects.length), 34, 800);
  row("Copy", copy === 1 ? "Yours" : `Yours, no. ${copy}`, 34, 800);
  rule();
  const code = barcode("AADITYA MOHAN");
  const k = (TEX_W - m * 2) / code.width;
  code.bars.forEach(([x, w]) => c.fillRect(m + x * k, y, w * k, 190));
}

/** Scissors lying sideways and drawn wide: the top of the printer is seen almost edge-on. */
function drawScissors() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const c = canvas.getContext("2d")!;
  c.fillStyle = PINK;
  c.fillRect(0, 0, 256, 256);
  c.strokeStyle = c.fillStyle = INK;
  c.lineCap = "round";
  c.translate(128, 128);
  c.rotate(Math.PI / 2);
  c.scale(1.4, 1.1);
  c.translate(-128, -128);
  for (const side of [-1, 1]) {
    c.lineWidth = 17;
    c.beginPath();
    c.arc(128 + side * 38, 184, 24, 0, Math.PI * 2);
    c.stroke();
    c.lineWidth = 19;
    c.beginPath();
    c.moveTo(128 + side * 26, 162);
    c.lineTo(128 - side * 32, 50);
    c.stroke();
  }
  return canvas;
}

export type Printer = { print: () => void; dispose: () => void };

export async function mountPrinter(host: HTMLElement, still: boolean): Promise<Printer> {
  const css = getComputedStyle(document.documentElement);
  await Promise.all([
    document.fonts.load(`600 20px ${css.getPropertyValue("--font-mono")}`),
    document.fonts.load(`800 20px ${css.getPropertyValue("--font-mono")}`),
    document.fonts.load(`900 20px ${css.getPropertyValue("--font-display")}`),
  ]).catch(() => {}); // a missing font must not cost us the printer

  let copy = 1;
  const sheet = document.createElement("canvas");
  drawReceipt(sheet, copy);

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    sheet.className = "receipt-flat";
    host.append(sheet);
    return { print: () => drawReceipt(sheet, ++copy), dispose: () => sheet.remove() };
  }

  renderer.setPixelRatio(2); // not devicePixelRatio: at 1x the small print is unreadable
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  host.append(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 40);
  scene.add(new HemisphereLight("#ffffff", "#5a5af0", 2.1));
  const sun = new DirectionalLight("#fff6e0", 2.6);
  sun.position.set(-3.5, 6, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 5, bottom: -3 });
  scene.add(sun);

  // ---- printer body
  const rig = new Group();
  scene.add(rig);
  const plastic = new MeshStandardMaterial({ color: CANARY, roughness: 0.48 });
  const dark = new MeshStandardMaterial({ color: INK, roughness: 0.6 });
  const pink = new MeshStandardMaterial({ color: PINK, roughness: 0.4 });
  const steel = new MeshStandardMaterial({ color: "#c9cbe0", roughness: 0.3, metalness: 0.7 });
  const part = (g: BufferGeometry, mat: MeshStandardMaterial, x: number, y: number, z: number) => {
    const mesh = new Mesh(g, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    rig.add(mesh);
    return mesh;
  };
  part(new RoundedBoxGeometry(2.5, 0.86, 2, 5, 0.16), plastic, 0, 0.46, 0);
  part(new RoundedBoxGeometry(2.34, 0.12, 1.84, 3, 0.05), dark, 0, 0.03, 0);
  // roll cover, a half drum behind the slot
  part(new CylinderGeometry(0.52, 0.52, 2.06, 40), plastic, 0, 0.86, -0.42).rotation.z = Math.PI / 2;
  part(new BoxGeometry(1.86, 0.05, 0.3), dark, 0, 0.885, 0.3);
  // serrated cutter
  part(new BoxGeometry(1.78, 0.07, 0.03), steel, 0, 0.93, 0.43);
  const tooth = new CylinderGeometry(0.001, 0.03, 0.05, 4);
  for (let i = 0; i < 28; i++) part(tooth, steel, -0.85 + i * 0.063, 0.985, 0.43);
  const button = part(new CylinderGeometry(0.2, 0.2, 0.1, 40), pink, 0.88, 0.9, 0.69);
  const cutter = part(new CylinderGeometry(0.2, 0.2, 0.1, 40), pink, -0.88, 0.9, 0.69);
  const scissors = new CanvasTexture(drawScissors());
  scissors.colorSpace = SRGBColorSpace;
  scissors.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const label = new Mesh(new CircleGeometry(0.197, 40), new MeshStandardMaterial({ map: scissors, roughness: 0.4 }));
  label.rotation.x = -Math.PI / 2;
  label.position.y = 0.051;
  cutter.add(label);
  const led = part(new CylinderGeometry(0.035, 0.035, 0.03, 16), steel, 0.54, 0.895, 0.7);
  for (let i = 0; i < 5; i++) part(new BoxGeometry(0.62, 0.025, 0.02), dark, -0.72, 0.3 + i * 0.085, 1.0);

  const floor = new Mesh(new PlaneGeometry(14, 14), new ShadowMaterial({ color: "#0b0b4a", opacity: 0.42 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.03;
  floor.receiveShadow = true;
  scene.add(floor);

  // ---- paper: one strip, bent along its length every frame
  const tex = new CanvasTexture(sheet);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const rows = SEG + 1;
  const pos = new BufferAttribute(new Float32Array(rows * 6), 3);
  const nor = new BufferAttribute(new Float32Array(rows * 6), 3);
  const uv = new BufferAttribute(new Float32Array(rows * 4), 2);
  const index: number[] = [];
  for (let i = 0; i < SEG; i++) {
    const a = i * 2;
    index.push(a, a + 1, a + 3, a, a + 3, a + 2);
  }
  const strip = new BufferGeometry();
  strip.setAttribute("position", pos).setAttribute("normal", nor).setAttribute("uv", uv).setIndex(index);
  const face = new MeshStandardMaterial({ map: tex, roughness: 0.85, side: FrontSide });
  // Blank paper is spliced in at `cut`; both are fractions of L, measured from the tip.
  const cut = { value: 0 }, blank = { value: 0 };
  // The paper is always shown smaller than its texture; default mipmapping blurs the print.
  face.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { cut, blank });
    shader.fragmentShader = "uniform float cut, blank;\n" + shader.fragmentShader.replace(
      "#include <map_fragment>",
      `float down = 1.0 - vMapUv.y;
      vec4 before = texture2D( map, vMapUv, -0.9 );
      vec4 after = texture2D( map, vMapUv + vec2( 0.0, blank ), -0.9 );
      vec4 empty = texture2D( map, vec2( 0.01, 0.99 ) );
      diffuseColor *= down < cut ? before : down < cut + blank ? empty : after;`
    );
  };
  const back = new MeshStandardMaterial({ color: "#dcdde6", roughness: 0.9, side: BackSide });
  const paper = new Group();
  for (const mat of [face, back]) {
    const mesh = new Mesh(strip, mat);
    mesh.frustumCulled = false;
    mesh.castShadow = mat === face;
    mesh.receiveShadow = true;
    paper.add(mesh);
  }
  face.shadowSide = DoubleSide;
  rig.add(paper);

  function bend(feed: number, t: number) {
    const step = feed / SEG;
    let y = 0.86, z = 0.3;
    for (let i = 0; i < rows; i++) {
      const d = i * step, tip = feed - d;
      // lean back slightly, sway more with height, and keep the roll's curl near the tip
      const curl = Math.max(0, 1 - tip / 0.85);
      const a = 0.05 + 0.035 * d + Math.sin(d * 1.25 - t * 1.1) * 0.03 * Math.min(d, 2.5) + curl * curl * 2.7 * Math.min(1, feed / 1.5);
      if (i > 0) {
        y += Math.cos(a) * step;
        z -= Math.sin(a) * step;
      }
      const skew = Math.sin(t * 0.7) * 0.012 * d;
      pos.setXYZ(i * 2, -W / 2 + skew, y, z);
      pos.setXYZ(i * 2 + 1, W / 2 + skew, y, z);
      for (const k of [0, 1]) {
        nor.setXYZ(i * 2 + k, 0, Math.sin(a), Math.cos(a));
        uv.setXY(i * 2 + k, k, 1 - tip / L);
      }
    }
    pos.needsUpdate = nor.needsUpdate = uv.needsUpdate = true;
  }

  // ---- state
  let feed = still ? INTRO_FEED : 0.25;
  let empty = false; // the receipt was cut off, so only blank paper is loaded
  let cutting = false; // this tear ends with an empty printer, not a new receipt
  let tear = 0; // seconds since the tear began; 0 when attached
  let press = 0, snip = 0; // how far each button is pushed in
  let px = 0, py = 0, rx = 0, ry = 0;
  let visible = true, raf = 0, last = 0, clock = 0;

  const scrolled = () => (still ? 0 : Math.min(1, Math.max(0, scrollY / innerHeight)));
  // scrolling feeds more paper out of the top of the screen
  const target = () => (empty ? 0 : INTRO_FEED + scrolled() * (L - INTRO_FEED)) + blank.value * L;

  /** What the slot holds once the old paper is gone. */
  function reload() {
    empty = cutting;
    cut.value = 0;
    blank.value = empty ? STUB / L : 0;
    if (empty) return;
    drawReceipt(sheet, ++copy);
    tex.needsUpdate = true;
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    clock += dt;

    const gap = target() - feed;
    const printing = !tear && gap > 0.01;
    if (printing) {
      const line = Math.sin(clock * 55) > -0.35 ? 1 : 0.08; // line feed: go, stop, go
      feed += Math.min(gap, Math.max(2.3, gap * 5) * line * dt);
    } else if (!tear && gap < -0.01) feed += gap * Math.min(1, dt * 8);

    if (tear) {
      tear += dt;
      const k = Math.min(1, tear / 0.55), e = k * k;
      paper.position.set(e * 1.6, e * 6.5, e * 1.2);
      paper.rotation.z = -e * 0.7;
      if (k === 1) {
        reload();
        paper.position.set(0, 0, 0);
        paper.rotation.z = 0;
        feed = empty ? 0 : 0.25;
        tear = 0;
      }
    }

    press = Math.max(0, press - dt * 5);
    button.position.y = 0.9 - press * 0.05;
    snip = Math.max(0, snip - dt * 5);
    cutter.position.y = 0.9 - snip * 0.05;
    led.material = printing ? pink : steel;
    rig.position.x = printing ? Math.sin(clock * 90) * 0.004 : 0;
    rx += (px - rx) * Math.min(1, dt * 5);
    ry += (py - ry) * Math.min(1, dt * 5);
    rig.rotation.set(ry * 0.07, -0.34 + rx * 0.3, 0);
    bend(feed, clock);
    renderer.render(scene, camera);
  }

  function renderStill() {
    rig.rotation.y = -0.34;
    bend(target(), 0);
    renderer.render(scene, camera);
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    // keep both the printer's width and the paper's height in frame
    const dist = Math.max(9.6, 7.6 / camera.aspect);
    camera.position.set(0, 3.3, dist);
    camera.lookAt(0, 2.12, 0);
    camera.updateProjectionMatrix();
    if (still) renderStill();
  }

  const run = () => {
    cancelAnimationFrame(raf);
    if (!still && visible && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  // Measured on screen, not raycast: the buttons are too small a target on a phone.
  const spot = new Vector3();
  const buttonAt = (e: MouseEvent) => {
    const box = renderer.domElement.getBoundingClientRect();
    const away = (mesh: Mesh) => {
      mesh.getWorldPosition(spot).project(camera);
      const x = box.left + ((spot.x + 1) / 2) * box.width, y = box.top + ((1 - spot.y) / 2) * box.height;
      return Math.hypot(e.clientX - x, e.clientY - y);
    };
    const feeder = away(button), cut = away(cutter);
    if (Math.min(feeder, cut) > Math.max(32, box.height * 0.05)) return null;
    return feeder < cut ? feedBlank : cutPaper;
  };
  function tearOff(leaveEmpty: boolean) {
    if (leaveEmpty && (tear || (empty && blank.value * L <= STUB))) return; // nothing to cut
    cutting = leaveEmpty;
    if (still) {
      reload();
      renderStill();
    } else if (!tear) tear = 0.001;
  }
  function print() {
    press = 1;
    tearOff(false);
  }
  function cutPaper() {
    snip = 1;
    tearOff(true);
  }
  function feedBlank() {
    if (tear) return;
    if (blank.value * L + BLANK_STEP > BLANK_MAX + 0.01) return print();
    if (!blank.value) cut.value = (target() - 0.13) / L; // 0.13 is still hidden behind the cutter
    blank.value += BLANK_STEP / L;
    press = 1;
    if (still) renderStill();
  }
  renderer.domElement.addEventListener("click", (e) => buttonAt(e)?.());
  renderer.domElement.addEventListener("pointermove", (e) => {
    renderer.domElement.style.cursor = buttonAt(e) ? "pointer" : "";
  });
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    px = (e.clientX / innerWidth) * 2 - 1;
    py = (e.clientY / innerHeight) * 2 - 1;
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  const sight = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    run();
  });
  sight.observe(host);
  document.addEventListener("visibilitychange", run);
  addEventListener("pointermove", onMove, { passive: true });
  resize();
  run();

  return {
    print,
    dispose() {
      cancelAnimationFrame(raf);
      sizes.disconnect();
      sight.disconnect();
      document.removeEventListener("visibilitychange", run);
      removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        if (o instanceof Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      [pink, steel].forEach((mat) => mat.dispose());
      tex.dispose();
      scissors.dispose();
      sun.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
