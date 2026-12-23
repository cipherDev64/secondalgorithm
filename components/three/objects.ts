import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { LOGO_BOX, LOGO_RIBBONS } from "./logo-path";

// The solid objects on the stage. All are about one unit tall, centred on the origin, and made of the
// same two materials: graphite faces with vermilion edges.

const TAU = Math.PI * 2;
export type Skin = { face: THREE.Material; edge: THREE.Material };

function extrude(shape: THREE.Shape, depth: number, bevel = 0.01, curveSegments = 10) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: depth - bevel * 2,
    curveSegments,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelOffset: -bevel, // cut inwards, so the front view keeps the drawn outline exactly
    bevelSegments: 3,
  });
  g.translate(0, 0, -(depth / 2 - bevel));
  const out = toCreasedNormals(g, 0.6);
  out.groups = g.groups;
  // The front and back are flat: point their normals straight out so the light slides across evenly.
  const pos = out.getAttribute("position");
  const nor = out.getAttribute("normal");
  const lids = g.groups[0];
  for (let i = lids.start; i < lids.start + lids.count; i++) nor.setXYZ(i, 0, 0, Math.sign(pos.getZ(i)));
  g.dispose();
  return out;
}

const slab = (skin: Skin, shape: THREE.Shape, depth: number, bevel?: number) =>
  new THREE.Mesh(extrude(shape, depth, bevel), [skin.face, skin.edge]);

function rounded(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y).lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  return s;
}

/* ---------- the logo: the uploaded mark's own outline, one solid per ribbon ---------- */

function ribbon(d: string) {
  const s = new THREE.Shape();
  const X = (v: string) => (parseFloat(v) - LOGO_BOX.x - LOGO_BOX.w / 2) / LOGO_BOX.h;
  const Y = (v: string) => -(parseFloat(v) - LOGO_BOX.y - LOGO_BOX.h / 2) / LOGO_BOX.h;
  const t = d.match(/[MLC]|-?[\d.]+/g) ?? [];
  let cmd = "";
  for (let i = 0; i < t.length; ) {
    if (/[MLC]/.test(t[i])) cmd = t[i++];
    if (cmd === "C") {
      s.bezierCurveTo(X(t[i]), Y(t[i + 1]), X(t[i + 2]), Y(t[i + 3]), X(t[i + 4]), Y(t[i + 5]));
      i += 6;
    } else {
      if (cmd === "M") s.moveTo(X(t[i]), Y(t[i + 1]));
      else s.lineTo(X(t[i]), Y(t[i + 1]));
      i += 2;
    }
  }
  return s;
}
export const logoRibbons = (skin: Skin) => LOGO_RIBBONS.map((d) => slab(skin, ribbon(d), 0.12));

/* ---------- one object per service ---------- */

type Model = { group: THREE.Group; move?: (t: number) => void };

const globe = (skin: Skin): Model => {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(new THREE.SphereGeometry(0.44, 48, 32), skin.face));
  const ring = (radius: number, y: number, turn?: number) => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.009, 10, 80), skin.edge);
    if (turn === undefined) m.rotation.x = Math.PI / 2;
    else m.rotation.y = turn;
    m.position.y = y;
    group.add(m);
  };
  for (let i = 0; i < 4; i++) ring(0.445, 0, (i / 4) * Math.PI);
  for (const y of [-0.24, 0, 0.24]) ring(Math.sqrt(0.445 ** 2 - y * y), y);
  return { group };
};

const panels = (skin: Skin): Model => {
  const group = new THREE.Group();
  const sheets = [-1, 0, 1].map((k) => {
    const sheet = new THREE.Group();
    sheet.add(slab(skin, rounded(0.8, 0.56, 0.05), 0.04, 0.008));
    const block = (w: number, h: number, x: number, y: number, m: THREE.Material) => {
      const b = new THREE.Mesh(extrude(rounded(w, h, 0.015), 0.022, 0.004), m);
      b.position.set(x, y, 0.03);
      sheet.add(b);
    };
    block(0.7, 0.05, 0, 0.2, skin.edge);
    block(0.18, 0.32, -0.26, -0.03, skin.face);
    block(0.46, 0.2, 0.12, 0.03, skin.face);
    block(0.46, 0.05, 0.12, -0.145, skin.face);
    sheet.position.set(k * 0.09, k * -0.1, k * 0.2);
    group.add(sheet);
    return sheet;
  });
  // The layers breathe apart and back together.
  return { group, move: (t) => sheets.forEach((s, i) => (s.position.z = (i - 1) * (0.2 + Math.sin(t * 0.9) * 0.05))) };
};

const network = (skin: Skin): Model => {
  const group = new THREE.Group();
  const cols = [2, 4, 4, 1].map((n, c) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * TAU + c * 0.6;
      const r = n === 1 ? 0 : n === 2 ? 0.22 : 0.34;
      return new THREE.Vector3(-0.46 + c * 0.31, Math.sin(a) * r, Math.cos(a) * r);
    }),
  );
  const ball = new THREE.SphereGeometry(0.065, 28, 20);
  cols.forEach((col, c) =>
    col.forEach((p) => {
      const m = new THREE.Mesh(ball, c === 3 ? skin.edge : skin.face);
      m.position.copy(p);
      if (c === 3) m.scale.setScalar(1.5);
      group.add(m);
    }),
  );
  const rod = new THREE.CylinderGeometry(0.0065, 0.0065, 1, 8);
  for (let c = 0; c < 3; c++)
    for (const a of cols[c])
      for (const b of cols[c + 1]) {
        const m = new THREE.Mesh(rod, skin.edge);
        m.position.copy(a).lerp(b, 0.5);
        m.scale.y = a.distanceTo(b);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
        group.add(m);
      }
  return { group };
};

const swatches = (skin: Skin): Model => {
  const group = new THREE.Group();
  const geo = extrude(rounded(0.24, 0.78, 0.04), 0.03, 0.006);
  geo.translate(0, 0.42, 0);
  const cards = Array.from({ length: 5 }, (_, i) => {
    const m = new THREE.Mesh(geo, i === 4 ? skin.edge : [skin.face, skin.edge]);
    m.position.set(0, -0.44, (i - 2) * 0.045);
    group.add(m);
    return m;
  });
  return { group, move: (t) => cards.forEach((m, i) => (m.rotation.z = (2 - i) * (0.31 + Math.sin(t * 0.9) * 0.045))) };
};

const gears = (skin: Skin): Model => {
  const group = new THREE.Group();
  const gear = (R: number, teeth: number) => {
    const s = new THREE.Shape();
    const step = TAU / teeth;
    for (let i = 0; i < teeth; i++)
      [[0, 0.82], [0.26, 0.82], [0.36, 1], [0.64, 1], [0.74, 0.82]].forEach(([f, q], k) => {
        const a = (i + f) * step;
        const x = Math.cos(a) * R * q;
        const y = Math.sin(a) * R * q;
        if (i || k) s.lineTo(x, y);
        else s.moveTo(x, y);
      });
    s.closePath();
    s.holes.push(new THREE.Path().absarc(0, 0, R * 0.36, 0, TAU, true));
    return slab(skin, s, 0.14);
  };
  const big = gear(0.33, 12);
  const little = gear(0.22, 8);
  big.position.set(-0.16, 0.11, 0);
  // Placed so the teeth of one fall in the gaps of the other.
  const dir = -0.72;
  little.position.set(-0.16 + Math.cos(dir) * 0.505, 0.11 + Math.sin(dir) * 0.505, 0);
  group.add(big, little);
  return {
    group,
    move: (t) => {
      big.rotation.z = t * 0.35;
      little.rotation.z = dir + Math.PI - ((big.rotation.z - dir) * 12) / 8;
    },
  };
};

const chart = (skin: Skin): Model => {
  const group = new THREE.Group();
  const bars = [0.24, 0.4, 0.58, 0.82].map((h, i) => {
    const g = extrude(rounded(0.17, h, 0.025), 0.17, 0.01);
    g.translate(0, h / 2, 0);
    const m = new THREE.Mesh(g, i === 3 ? skin.edge : [skin.face, skin.edge]);
    m.position.set(-0.36 + i * 0.24, -0.42, 0);
    group.add(m);
    return m;
  });
  return { group, move: (t) => bars.forEach((m, i) => (m.scale.y = 1 + Math.sin(t * 1.1 - i * 0.7) * 0.05)) };
};

const shield = (skin: Skin): Model => {
  const group = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(0, 0.5).quadraticCurveTo(0.2, 0.4, 0.4, 0.38).lineTo(0.4, 0.02);
  s.quadraticCurveTo(0.38, -0.34, 0, -0.5).quadraticCurveTo(-0.38, -0.34, -0.4, 0.02).lineTo(-0.4, 0.38).quadraticCurveTo(-0.2, 0.4, 0, 0.5);
  group.add(slab(skin, s, 0.16, 0.014));
  const tick = new THREE.Shape();
  [[-0.21, 0.02], [-0.15, 0.08], [-0.05, -0.02], [0.16, 0.2], [0.22, 0.14], [-0.05, -0.14]].forEach(([x, y], i) =>
    i ? tick.lineTo(x, y) : tick.moveTo(x, y),
  );
  tick.closePath();
  const front = new THREE.Mesh(extrude(tick, 0.06, 0.008), skin.edge);
  front.position.z = 0.1;
  group.add(front);
  return { group };
};

// In the order of content/services.ts.
export const serviceModels = (skin: Skin) => [globe, panels, network, swatches, gears, chart, shield].map((f) => f(skin));

/* ---------- the question mark ---------- */

export const question = (skin: Skin) => {
  const group = new THREE.Group();
  const V = (x: number, y: number) => new THREE.Vector3(x, y, 0);
  const curve = new THREE.CatmullRomCurve3(
    [V(-0.22, 0.24), V(-0.16, 0.37), V(0, 0.43), V(0.18, 0.36), V(0.23, 0.2), V(0.15, 0.06), V(0.03, -0.04), V(0, -0.19)],
    false,
    "centripetal",
  );
  group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 90, 0.07, 24), skin.face));
  const cap = new THREE.SphereGeometry(0.07, 24, 18);
  for (const p of [curve.getPoint(0), curve.getPoint(1)]) {
    const m = new THREE.Mesh(cap, skin.face);
    m.position.copy(p);
    group.add(m);
  }
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 32, 24), skin.edge);
  dot.position.set(0, -0.4, 0);
  group.add(dot);
  return group;
};
