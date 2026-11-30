window.makeCafe = function (canvas) {
  const T = THREE, PI = Math.PI, Y0 = 0.6;
  const C = { mint: 0x9fd6b9, cream: 0xf3ead2, green: 0x0e4a33, ochre: 0xc98a2b, brass: 0xb88a3e, glass: 0x13262a, clay: 0xb8662f, wood: 0x6b4a2f };
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  R.setClearColor(0, 0);
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const S = new T.Scene(), root = new T.Group();
  S.add(root, new T.HemisphereLight(0xfff4dc, 0xa9c9b4, 1.5));
  const L = new T.DirectionalLight(0xfff0d0, 2.2);
  L.position.set(-3, 14, 10);
  S.add(L);

  // helpers
  const M = {};
  const m = (c, o = {}) => M[c + JSON.stringify(o)] || (M[c + JSON.stringify(o)] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.7 }, o)));
  const add = (p, g, c, x, y, z) => {
    const o = new T.Mesh(g, typeof c == 'number' ? m(c) : c);
    o.position.set(x, y, z);
    p.add(o);
    return o;
  };
  const b = (p, c, w, h, d, x, y, z) => add(p, new T.BoxGeometry(w, h, d), c, x, y, z);
  const cy = (p, c, rt, rb, h, x, y, z, n = 14) => add(p, new T.CylinderGeometry(rt, rb, h, n), c, x, y, z);
  const SG = new T.SphereGeometry(1, 14, 10);
  const sp = (p, c, r, x, y, z) => add(p, SG, c, x, y, z).scale.setScalar(r);
  const fl = (g, mt, x, y, z) => {
    g.rotateX(-PI / 2);
    return add(root, g, mt, x, y, z);
  };
  const hx = n => '#' + n.toString(16).padStart(6, '0');
  const tex = (w, h, f) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    f(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  };
  const tiles = (a, bb, g, rx, ry) => {
    const t = tex(64, 64, c => {
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        c.fillStyle = hx((i + j) % 2 ? a : bb);
        c.fillRect(i * 32, j * 32, 32, 32);
      }
      c.strokeStyle = hx(g);
      c.lineWidth = 3;
      c.strokeRect(0, 0, 64, 64);
      c.beginPath();
      c.moveTo(32, 0); c.lineTo(32, 64);
      c.moveTo(0, 32); c.lineTo(64, 32);
      c.stroke();
    });
    t.repeat.set(rx, ry);
    return t;
  };
  const rr = (s, r) => {
    const h = s / 2, p = new T.Shape();
    p.moveTo(-h + r, -h);
    p.lineTo(h - r, -h);
    p.absarc(h - r, -h + r, r, -PI / 2, 0);
    p.lineTo(h, h - r);
    p.absarc(h - r, h - r, r, 0, PI / 2);
    p.lineTo(-h + r, h);
    p.absarc(-h + r, h - r, r, PI / 2, PI);
    p.lineTo(-h, -h + r);
    p.absarc(-h + r, -h + r, r, PI, PI * 1.5);
    return p;
  };

  // plinth, tiles, paving, baked shadows
  const pg = new T.ExtrudeGeometry(rr(14, 1.6), { depth: 0.5, bevelSize: 0.06, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 10 });
  pg.rotateX(-PI / 2);
  add(root, pg, C.green, 0, 0.05, 0);
  fl(new T.ShapeGeometry(rr(13.2, 1.2), 10), new T.MeshStandardMaterial({ map: tiles(C.cream, 0xd5e3c4, 0xb7c9a9, 0.5, 0.5), roughness: 0.6 }), 0, Y0 + 0.01, 0);
  fl(new T.PlaneGeometry(9.6, 4.4), new T.MeshStandardMaterial({ map: tiles(0xe2c88f, 0xd6b878, 0xa88b50, 8, 3.7), roughness: 0.8 }), 0, Y0 + 0.02, 4.1);
  b(root, C.cream, 9.8, 0.12, 0.18, 0, Y0 + 0.06, 6.4);
  const shT = tex(64, 64, c => {
    const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(20,50,40,.55)');
    g.addColorStop(0.6, 'rgba(20,50,40,.4)');
    g.addColorStop(1, 'rgba(20,50,40,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
  });
  const shM = new T.MeshBasicMaterial({ map: shT, transparent: true, depthWrite: false });
  const shd = (x, z, w, d) => fl(new T.PlaneGeometry(w, d), shM, x, Y0 + 0.03, z);
  shd(1.2, -1.8, 9, 10);

  // walls, base, roof
  b(root, C.mint, 6, 3.3, 6.7, 0, 2.25, -1.65);
  b(root, C.mint, 6, 3, 7, 0, 5.4, -1.5);
  b(root, C.green, 6.2, 0.5, 6.9, 0, Y0 + 0.25, -1.55);

  // ground floor: glass, mullions, door, columns, beam
  const GL = m(C.glass, { roughness: 0.15, metalness: 0.3, emissive: 0x0a2a2a });
  b(root, GL, 3.35, 2.3, 0.06, -0.925, 2.35, 1.72);
  b(root, C.green, 3.35, 0.6, 0.08, -0.925, 0.9, 1.73);
  for (let i = 0; i <= 3; i++) b(root, i % 3 ? C.brass : C.green, 0.08, 2.3, 0.1, -2.6 + i * 3.35 / 3, 2.35, 1.77);
  b(root, C.brass, 3.35, 0.07, 0.1, -0.925, 2.9, 1.77);
  b(root, C.green, 3.35, 0.08, 0.1, -0.925, 1.2, 1.77);
  b(root, C.cream, 1.5, 2.7, 0.04, 1.85, 1.95, 1.71);
  b(root, C.green, 1.2, 2.5, 0.08, 1.85, 1.85, 1.75);
  b(root, GL, 0.8, 1.7, 0.04, 1.85, 2.1, 1.8);
  b(root, C.brass, 0.05, 0.5, 0.06, 2.25, 1.8, 1.82);
  b(root, C.brass, 1.0, 0.25, 0.05, 1.85, 0.8, 1.8);
  [-2.8, 0.95, 2.8].forEach(x => {
    cy(root, C.cream, 0.17, 0.19, 2.9, x, 2.2, 1.9);
    b(root, C.cream, 0.5, 0.15, 0.5, x, 0.68, 1.9);
    b(root, C.cream, 0.5, 0.12, 0.5, x, 3.7, 1.9);
  });
  b(root, C.cream, 6.2, 0.25, 0.5, 0, 3.775, 1.9);

  // striped awning with scallops
  const A = new T.Group();
  A.position.set(0, 3.7, 2.15);
  A.rotation.x = Math.atan(0.55 / 1.95);
  root.add(A);
  const st = tex(32, 4, c => {
    c.fillStyle = hx(C.green);
    c.fillRect(0, 0, 16, 4);
    c.fillStyle = hx(C.cream);
    c.fillRect(16, 0, 16, 4);
  });
  st.repeat.set(4, 1);
  b(A, new T.MeshStandardMaterial({ map: st, roughness: 0.8 }), 6.4, 0.06, 2, 0, 0, 1);
  const sg = new T.CircleGeometry(0.4, 14, 0, PI);
  sg.rotateX(PI / 2);
  for (let i = 0; i < 8; i++) add(A, sg, m(i % 2 ? C.cream : C.green, { side: T.DoubleSide }), -2.8 + i * 0.8, 0, 2);

  // CAFE sign
  const sn = tex(512, 128, (c, w, h) => {
    c.fillStyle = hx(C.green);
    c.fillRect(0, 0, w, h);
    c.strokeStyle = hx(C.ochre);
    c.lineWidth = 6;
    c.strokeRect(8, 8, w - 16, h - 16);
    c.fillStyle = hx(C.cream);
    c.font = '600 74px Inter,sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    [...'CAFE'].forEach((ch, i) => c.fillText(ch, 256 + (i - 1.5) * 100, 68));
  });
  add(root, new T.PlaneGeometry(3.2, 0.8), new T.MeshBasicMaterial({ map: sn }), 0, 4.35, 2.03);

  // balcony
  b(root, C.cream, 4.8, 0.14, 1, 0, 4.9, 2.5);
  for (let i = 0; i < 13; i++) b(root, C.green, 0.05, 0.5, 0.05, -2.4 + i * 0.4, 5.22, 2.95);
  b(root, C.brass, 4.85, 0.06, 0.06, 0, 5.5, 2.95);
  [-1, 1].forEach(s => b(root, C.brass, 0.06, 0.06, 0.95, s * 2.4, 5.5, 2.475));

  // paneled windows
  const win = (x, y, z, ry, w, h) => {
    const g = new T.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    root.add(g);
    b(g, C.cream, w + 0.3, h + 0.3, 0.1, 0, 0, 0);
    b(g, GL, w, h, 0.12, 0, 0, 0);
    b(g, C.green, 0.06, h, 0.14, 0, 0, 0);
    [-1, 1].forEach(s => b(g, C.green, w, 0.06, 0.14, 0, s * h / 6, 0));
    b(g, C.ochre, w + 0.4, 0.08, 0.25, 0, -h / 2 - 0.17, 0.08);
  };
  win(-1.5, 5.95, 2, 0, 1.2, 1.5);
  win(1.5, 5.95, 2, 0, 1.2, 1.5);
  [-4, -2.3, -0.6].forEach(z => {
    win(3, 5.95, z, PI / 2, 0.9, 1.5);
    if (z < -1) win(3, 2.5, z, PI / 2, 0.9, 1.6);
  });

  // layered cornice and roof
  for (let i = 0; i < 21; i++) b(root, C.cream, 0.15, 0.12, 0.12, -3 + i * 0.3, 6.82, 2.06);
  b(root, C.cream, 6.3, 0.18, 7.3, 0, 6.99, -1.5);
  b(root, C.ochre, 6.5, 0.1, 7.5, 0, 7.13, -1.5);
  b(root, C.cream, 6.7, 0.2, 7.7, 0, 7.28, -1.5);
  b(root, C.green, 6.2, 0.04, 7.2, 0, 7.4, -1.5);
  [-5.275, 2.275].forEach(z => b(root, C.cream, 6.7, 0.2, 0.15, 0, 7.48, z));
  [-3.275, 3.275].forEach(x => b(root, C.cream, 0.15, 0.2, 7.7, x, 7.48, -1.5));

  // trees, tables, chairs
  const leaves = [0x1f6b43, 0x2f8556, 0x174f35];
  const tree = (x, z, s) => {
    const g = new T.Group();
    g.position.set(x, Y0, z);
    g.scale.setScalar(s);
    root.add(g);
    cy(g, C.clay, 0.42, 0.3, 0.6, 0, 0.3, 0);
    cy(g, C.ochre, 0.45, 0.45, 0.08, 0, 0.62, 0);
    cy(g, C.wood, 0.07, 0.09, 1, 0, 1.1, 0, 8);
    [[0, 2, 0, 0.75], [0.5, 1.7, 0.2, 0.5], [-0.45, 1.75, -0.1, 0.5], [0.1, 2.5, -0.1, 0.5], [-0.1, 1.8, 0.5, 0.45]].forEach((q, i) => sp(g, leaves[i % 3], q[3], q[0], q[1], q[2]));
    shd(x + 0.3 * s, z - 0.5 * s, 2.2 * s, 2 * s);
  };
  const chair = (x, z, ry) => {
    const g = new T.Group();
    g.position.set(x, Y0, z);
    g.rotation.y = ry;
    root.add(g);
    b(g, C.green, 0.5, 0.07, 0.5, 0, 0.5, 0);
    b(g, C.green, 0.5, 0.55, 0.06, 0, 0.8, -0.22);
    [-0.2, 0.2].forEach(s => b(g, C.brass, 0.05, 0.5, 0.44, s, 0.25, 0));
  };
  const set = (x, z) => {
    const g = new T.Group();
    g.position.set(x, Y0, z);
    root.add(g);
    cy(g, C.cream, 0.55, 0.55, 0.07, 0, 0.9, 0, 20);
    cy(g, C.brass, 0.05, 0.05, 0.9, 0, 0.45, 0, 8);
    cy(g, C.brass, 0.28, 0.3, 0.05, 0, 0.03, 0, 12);
    cy(g, C.ochre, 0.07, 0.05, 0.1, 0.15, 0.98, 0, 10);
    chair(x - 0.85, z, PI / 2);
    chair(x + 0.85, z, -PI / 2);
    shd(x + 0.2, z - 0.3, 3, 2);
  };
  tree(-4.8, 3, 1.05);
  tree(4.8, 3, 1.05);
  tree(5.3, -3.5, 0.9);
  tree(-4.3, 6, 0.75);
  set(-1.8, 5.2);
  set(1.6, 5.5);

  // camera fit points: plinth arcs and roof corners
  const pts = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    for (let k = 0; k < 5; k++) {
      const a = k * PI / 8;
      pts.push(new T.Vector3(sx * (5.4 + 1.66 * Math.cos(a)), 0, sz * (5.4 + 1.66 * Math.sin(a))));
    }
    pts.push(new T.Vector3(sx * 3.4, 7.6, sz > 0 ? 2.4 : -5.4));
  }
  const cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 200);
  const tgt = new T.Vector3(0, 3, 0), v = new T.Vector3(), d = new T.Vector3();
  let W = 0, H = 0;

  // Paperwork scenes (slides 2 and 3) come from paperwork.js. They are built
  // lazily the first time the deck nears slide 2, never on hidden slides.
  // Each has its own scene and camera but shares this renderer and canvas.
  R.autoClear = false;
  const SHIFT = 0.9; // fraction of canvas height that a scene travels while entering or leaving
  const sm = (x, a, b) => T.MathUtils.smoothstep(x, a, b);
  const pcam = new T.PerspectiveCamera(30, 1, 1, 100);
  pcam.position.set(0, 0, 24);
  let ext = null, extTried = false;
  const buildExt = () => {
    extTried = true;
    if (typeof window.createPaperworkScenes !== 'function') return;
    try {
      const r = window.createPaperworkScenes(T);
      if (!r || !r.papers || !r.office) return;
      const sp1 = new T.Scene(), so1 = new T.Scene();
      sp1.add(r.papers);
      so1.add(r.office);
      ext = { papers: sp1, office: so1, update: typeof r.update === 'function' ? r.update : null };
    } catch (e) {
      ext = null;
    }
  };
  const pass = (scene, camera, up, w, h) => {
    if (up) camera.setViewOffset(w, h, 0, Math.round(up), w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    R.clearDepth();
    R.render(scene, camera);
  };

  return function draw(progress = 0) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (w !== W || h !== H) {
      W = w;
      H = h;
      R.setSize(w, h, false);
    }
    const p = Math.min(8, Math.max(0, progress));
    if (!ext && !extTried && p > 0.001 && p < 3) buildExt();
    if (!ext && p > 0.001 && p < 3) throw new Error("Paperwork scene unavailable");
    // Scene weights: 0 cafe, 1 papers, 2 office. Outgoing scenes slide up and
    // out while the incoming scene rises from below, so no frame is empty.
    const t01 = sm(p, 0, 1), t12 = sm(p, 1, 2);
    const cafeOn = p < 1 || p > 6.9 || (!ext && p < 3);
    const papersOn = !!ext && p > 0 && p < 2;
    const officeOn = !!ext && p > 1 && p < 3;
    R.clear();
    // Start at the shopfront; the outro eases toward a slightly turned view.
    const turn = sm(p, 2, 8);
    const el = (20 + 9 * turn) * PI / 180;
    const az = (27 + 9 * turn) * PI / 180;
    d.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    cam.position.copy(tgt).addScaledVector(d, 80);
    cam.lookAt(tgt);
    cam.updateMatrixWorld();
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const p of pts) {
      v.copy(p).applyMatrix4(cam.matrixWorldInverse);
      x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x);
      y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y);
    }
    let hw = (x1 - x0) * 0.55, hh = (y1 - y0) * 0.55;
    const a = w / h, cx = (x0 + x1) / 2, cyy = (y0 + y1) / 2;
    if (hw / hh < a) hw = hh * a; else hh = hw / a;
    cam.left = cx - hw; cam.right = cx + hw;
    cam.top = cyy + hh; cam.bottom = cyy - hh;
    if (cafeOn) pass(S, cam, ext && p < 3 ? sm(p, 0, 1) * SHIFT * h : 0, w, h);

    if (papersOn || officeOn) {
      const a2 = w / h, half = Math.max(5.95, 7.1 / a2);
      pcam.aspect = a2;
      pcam.fov = 2 * Math.atan(half / 24) * 180 / PI;
      if (ext.update) ext.update(p);
      if (papersOn) pass(ext.papers, pcam, (p < 1 ? -(1 - t01) : t12) * SHIFT * h, w, h);
      if (officeOn) pass(ext.office, pcam, (p < 2 ? -(1 - t12) : 0) * SHIFT * h, w, h);
    }
  };
};
