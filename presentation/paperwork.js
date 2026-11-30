window.createPaperworkScenes = function (T) {
  const P = Math.PI,
    V = T.Vector3,
    M = {};
  const mt = (c, r, o) =>
    o
      ? new T.MeshStandardMaterial(Object.assign({ color: c, roughness: r }, o))
      : M[c + "|" + r] ||
        (M[c + "|" + r] = new T.MeshStandardMaterial({
          color: c,
          roughness: r,
        }));
  const cv = (w, h, f) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    f(c.getContext("2d"), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  const grain = (x, w, h, col) => {
    x.fillStyle = col;
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 600; i++) {
      x.fillStyle = i % 2 ? "rgba(120,100,60,.07)" : "rgba(255,255,255,.14)";
      x.fillRect((i * 73) % w, (i * 151) % h, 2, 2);
    }
  };
  const rs = (w, h, r) => {
    const s = new T.Shape(),
      x = -w / 2,
      y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };
  const slab = (w, h, d, r, m) => {
    const g = new T.ExtrudeGeometry(rs(w, h, r), {
      depth: d,
      bevelEnabled: true,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      bevelSegments: 2,
      curveSegments: 6,
    });
    g.translate(0, 0, -d / 2);
    return new T.Mesh(g, m);
  };
  const sp = (r, m, x = 1, y = 1, z = 1) => {
    const o = new T.Mesh(new T.SphereGeometry(r, 20, 14), m);
    o.scale.set(x, y, z);
    return o;
  };
  const at = (p, o, x, y, z) => {
    o.position.set(x, y, z);
    p.add(o);
    return o;
  };
  const limb = (p, a, b, r, m) => {
    const A = new V(...a),
      d = new V(...b).sub(A),
      L = d.length(),
      o = new T.Mesh(
        new T.CapsuleGeometry(r, Math.max(L - 2 * r, 0.01), 4, 10),
        m,
      );
    o.position.copy(A).addScaledVector(d, 0.5);
    o.quaternion.setFromUnitVectors(new V(0, 1, 0), d.normalize());
    p.add(o);
    return o;
  };
  const lights = (g) => {
    g.add(new T.HemisphereLight(0xfff4dc, 0x244a3c, 1.1));
    const d = new T.DirectionalLight(0xfff0d0, 1.6);
    d.position.set(-6, 10, 12);
    g.add(d);
  };
  const shM = new T.MeshBasicMaterial({
    map: cv(64, 64, (x) => {
      const g = x.createRadialGradient(32, 32, 2, 32, 32, 32);
      g.addColorStop(0, "rgba(10,30,20,.5)");
      g.addColorStop(1, "rgba(10,30,20,0)");
      x.fillStyle = g;
      x.fillRect(0, 0, 64, 64);
    }),
    transparent: true,
    depthWrite: false,
  });
  const sh = (p, x, y, z, w, d) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, d), shM);
    m.rotation.x = -P / 2;
    return at(p, m, x, y, z);
  };
  const sheet = (w, h, t) => {
    const g = new T.Group();
    g.add(slab(w, h, 0.08, 0.25, mt(0xf2ead6, 0.95)));
    if (t) {
      const o = new T.Mesh(
        new T.PlaneGeometry(w - 0.3, h - 0.3),
        new T.MeshStandardMaterial({ map: t, roughness: 0.95 }),
      );
      o.position.z = 0.08;
      g.add(o);
    }
    return g;
  };
  const GR = "#1f4a38";
  const planT = cv(256, 320, (x, w, h) => {
    grain(x, w, h, "#f2ead6");
    x.strokeStyle = "rgba(79,154,130,.25)";
    x.lineWidth = 1;
    for (let i = 1; i < 10; i++) {
      x.beginPath();
      x.moveTo(i * 26, 0);
      x.lineTo(i * 26, h);
      x.moveTo(0, i * 32);
      x.lineTo(w, i * 32);
      x.stroke();
    }
    x.strokeStyle = GR;
    x.lineJoin = x.lineCap = "round";
    x.lineWidth = 8;
    x.beginPath();
    x.moveTo(100, 280);
    x.lineTo(30, 280);
    x.lineTo(30, 40);
    x.lineTo(226, 40);
    x.lineTo(226, 280);
    x.lineTo(150, 280);
    x.moveTo(30, 150);
    x.lineTo(110, 150);
    x.moveTo(226, 150);
    x.lineTo(170, 150);
    x.stroke();
    x.lineWidth = 3;
    x.beginPath();
    x.moveTo(100, 280);
    x.lineTo(100, 230);
    x.stroke();
    x.beginPath();
    x.arc(100, 280, 50, -P / 2, 0);
    x.stroke();
    x.beginPath();
    x.arc(80, 95, 17, 0, 7);
    x.moveTo(181, 95);
    x.arc(165, 95, 16, 0, 7);
    x.moveTo(205, 230);
    x.arc(180, 230, 25, 0, 7);
    x.rect(55, 190, 44, 30);
    x.stroke();
  });
  const listT = cv(256, 320, (x, w, h) => {
    grain(x, w, h, "#f2ead6");
    x.strokeStyle = "rgba(31,74,56,.55)";
    x.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      const y = 60 + i * 38;
      x.beginPath();
      x.rect(32, y - 22, 24, 24);
      x.moveTo(72, y);
      x.lineTo(200 - (i % 3) * 28, y);
      x.stroke();
    }
  });
  const heroT = cv(256, 320, (x, w, h) => {
    grain(x, w, h, "#f2ead6");
    x.fillStyle = GR;
    x.fillRect(0, 0, w, 60);
    x.strokeStyle = "rgba(31,74,56,.75)";
    x.lineCap = "round";
    x.lineWidth = 4;
    for (let i = 0; i < 5; i++) {
      const y = 112 + i * 44;
      x.beginPath();
      x.rect(28, y - 17, 26, 26);
      x.moveTo(72, y - 4);
      x.lineTo(214 - (i % 3) * 26, y - 4);
      x.stroke();
    }
  });
  // PAPERS
  const papers = new T.Group(),
    folio = new T.Group();
  papers.add(folio);
  lights(papers);
  const sb = new T.Mesh(new T.PlaneGeometry(9, 8), shM);
  at(papers, sb, 0.5, -0.6, -2.5);
  at(folio, slab(7.2, 6.6, 0.25, 0.5, mt(0x1f4a38, 0.9)), 0, 0, -0.45);
  const defs = [
      [-0.9, -0.3, 0, 0.23, null],
      [0.15, 0.15, 0.25, 0.1, planT],
      [1.2, 0.5, 0.5, -0.13, heroT],
    ],
    S = [];
  defs.forEach((d) => {
    const s = sheet(5.4, 6, d[4]);
    s.rotation.z = d[3];
    at(folio, s, d[0], d[1], d[2]);
    S.push(s);
  });
  const tab = slab(0.9, 1.3, 0.1, 0.22, mt(0xd9a21b, 0.8));
  at(S[1], tab, 2.9, 1.2, 0);
  const fl = new T.Mesh(
    new T.ShapeGeometry(
      new T.Shape([
        new T.Vector2(1.7, 3),
        new T.Vector2(2.7, 2),
        new T.Vector2(1.7, 2),
      ]),
    ),
    mt(0xd8cdb0, 0.95),
  );
  at(S[0], fl, 0, 0, 0.1);
  fl.rotation.z = -0.03;
  const cl = new T.Mesh(
    new T.TubeGeometry(
      new T.CatmullRomCurve3(
        [
          [-0.4, 0.55],
          [-0.4, -0.6],
          [-0.2, -0.95],
          [0.2, -0.95],
          [0.4, -0.6],
          [0.4, 0.7],
          [0.3, 1.05],
          [0.05, 0.95],
          [0.05, -0.4],
        ].map((a) => new V(a[0], a[1], 0)),
        false,
        "centripetal",
      ),
      60,
      0.05,
      8,
    ),
    mt(0xb8923a, 0.35, { metalness: 0.8 }),
  );
  cl.rotation.z = -0.12;
  cl.scale.setScalar(0.8);
  at(S[2], cl, -1.3, 2.35, 0.14);
  folio.scale.setScalar(1.3);
  // OFFICE
  const office = new T.Group(),
    root = new T.Group();
  office.add(root);
  lights(office);
  const IV = mt(0xf2ead6, 0.9),
    JD = mt(0x4f9a82, 0.85),
    GN = mt(0x1f4a38, 0.9),
    MU = mt(0xd9a21b, 0.8),
    SK = mt(0xd8a070, 0.8),
    HR = mt(0x1d1818, 0.7),
    OC = mt(0xc98a2b, 0.95),
    KK = mt(0x2a2320, 0.6);
  const fl2 = slab(10, 8.2, 0.5, 1, GN);
  fl2.rotation.x = -P / 2;
  at(root, fl2, 0, -3.85, 0);
  const tt = cv(256, 256, (x) => {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        x.fillStyle = (i + j) % 2 ? "#e9dfc4" : "#6fae98";
        x.fillRect(i * 64, j * 64, 64, 64);
      }
    x.strokeStyle = "rgba(31,74,56,.3)";
    x.strokeRect(0, 0, 256, 256);
  });
  tt.wrapS = tt.wrapT = T.RepeatWrapping;
  tt.repeat.set(3, 3);
  const ft = new T.Mesh(
    new T.PlaneGeometry(9.5, 7.7),
    new T.MeshStandardMaterial({ map: tt, roughness: 0.9 }),
  );
  ft.rotation.x = -P / 2;
  at(root, ft, 0, -3.59, 0);
  at(root, slab(8.4, 1.7, 1, 0.25, JD), 0, -2.75, -2.4);
  at(root, slab(8.8, 0.2, 1.3, 0.1, MU), 0, -1.8, -2.4);
  [0x4f9a82, 0xd9a21b, 0xf2ead6, 0x2f6b55, 0xd9a21b, 0x4f9a82].forEach((c, i) =>
    at(
      root,
      slab(0.45, 1.1, 0.35, 0.1, mt(c, 0.85)),
      -4 + i * 0.5,
      -1.15,
      -2.4,
    ),
  );
  [2.8, 4.8].forEach((x) =>
    limb(root, [x, -1.7, -2.5], [x, 2.4, -2.5], 0.15, JD),
  );
  at(root, slab(2.4, 0.4, 0.5, 0.15, MU), 3.8, 2.5, -2.5);
  const paneT = cv(128, 160, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#dff0e6");
    g.addColorStop(1, "#a9cfc0");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      x.fillStyle = "rgba(255,255,255,.25)";
      x.fillRect((i * 37) % w, (i * 91) % h, 2, 2);
    }
    x.fillStyle = "rgba(31,74,56,.75)";
    x.fillRect(18, 100, 92, 12);
  });
  at(
    root,
    new T.Mesh(
      new T.PlaneGeometry(1.9, 3.9),
      new T.MeshStandardMaterial({
        map: paneT,
        transparent: true,
        opacity: 0.85,
        roughness: 0.5,
      }),
    ),
    3.8,
    0.4,
    -2.5,
  );
  const plT = cv(128, 64, (x, w, h) => {
    grain(x, w, h, "#f2ead6");
    x.fillStyle = GR;
    x.font = 'bold 46px Kanit,"Noto Sans Thai",Thonburi,sans-serif';
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("เขต", 64, 34);
  });
  const plc = new T.Group();
  limb(
    plc,
    [0, -3.6, 0],
    [0, -1.9, 0],
    0.08,
    mt(0xb08a2c, 0.4, { metalness: 0.7 }),
  );
  const pb = slab(1.5, 0.8, 0.1, 0.2, IV);
  at(plc, pb, 0, -1.6, 0);
  at(
    plc,
    new T.Mesh(
      new T.PlaneGeometry(1.3, 0.65),
      new T.MeshStandardMaterial({ map: plT }),
    ),
    0,
    -1.6,
    0.09,
  );
  at(root, plc, -4, 0, -0.6);
  sh(root, -4, -3.58, -0.6, 1.8, 1.2);
  const dk = slab(7.4, 3.2, 0.3, 0.3, mt(0xc9a46a, 0.9));
  dk.rotation.x = -P / 2;
  at(root, dk, 0, -2.3, 2.3);
  [
    [-3.2, 0.9],
    [3.2, 0.9],
    [-3.2, 3.5],
    [3.2, 3.5],
  ].forEach((a) =>
    limb(root, [a[0], -3.5, a[1]], [a[0], -2.5, a[1]], 0.17, mt(0x8a6a3c, 0.9)),
  );
  sh(root, 0, -3.58, 2.3, 7.6, 3.6);
  const DP = [];
  [
    [-2.6, 1.5, 0.4, planT],
    [2.4, 1.9, -0.5, listT],
    [-0.6, 3, 0.2, planT],
    [0.8, 1.6, 1.2, null],
  ].forEach((d) => {
    const s = sheet(2, 2.6, d[3]);
    s.rotation.set(-P / 2, 0, d[2]);
    at(root, s, d[0], -2.1, d[1] + 0.8);
    DP.push(s);
  });
  at(
    root,
    new T.Mesh(new T.CylinderGeometry(1.1, 1.2, 0.4, 24), MU),
    0,
    -3.4,
    -0.1,
  );
  sh(root, 0, -3.58, 0, 3, 3);
  const body = sp(1.3, OC, 1, 1.25, 0.9);
  at(root, body, 0, -1.2, 0);
  const apM = mt(0x1b4332, 1, { side: T.DoubleSide }),
    TN = mt(0xb89a6a, 0.95);
  const bib = new T.Mesh(
    new T.SphereGeometry(1.35, 24, 12, P / 2 - 0.75, 1.5, 1.0, 1.3),
    apM,
  );
  bib.scale.set(1, 1.25, 0.9);
  at(root, bib, 0, -1.2, 0);
  at(root, slab(0.75, 0.5, 0.06, 0.1, mt(0x2a5a46, 1)), 0, -1.55, 1.2);
  [-1, 1].forEach((s) => {
    limb(root, [s * 0.62, -0.3, 0.88], [s * 0.5, 0.4, 0.14], 0.1, TN);
    limb(root, [s * 0.5, 0.4, 0.14], [s * 0.5, 0.0, -0.75], 0.1, TN);
  });
  limb(root, [0, -0.1, 0], [0, 0.6, 0], 0.38, SK);
  const head = new T.Group();
  at(root, head, 0, 1.55, 0.1);
  at(head, sp(1.05, SK, 1, 1.08, 1), 0, 0, 0);
  [-1, 1].forEach((s) => {
    at(head, sp(0.2, SK, 0.6, 1, 0.8), s * 1.03, 0, 0);
    at(head, sp(0.2, IV, 1, 1.1, 0.5), s * 0.4, 0.1, 0.93);
    at(head, sp(0.1, KK, 1, 1, 0.5), s * 0.4 + 0.07, 0.06, 1.0);
    const b = new T.Mesh(new T.CapsuleGeometry(0.07, 0.38, 4, 8), HR);
    b.rotation.z = s < 0 ? 0.2 - P / 2 : P / 2 - 0.2;
    at(head, b, s * 0.42, 0.53, 0.92);
    at(head, sp(0.17, mt(0xe58a7a, 0.9), 1, 0.6, 0.2), s * 0.62, -0.22, 0.8);
  });
  const mo = new T.Mesh(
    new T.TorusGeometry(0.17, 0.035, 6, 12, P),
    mt(0x7a2f2a, 0.8),
  );
  at(head, mo, 0.05, -0.55, 0.96);
  at(head, sp(0.11, mt(0xc48a5c, 0.8)), 0, -0.12, 1.0);
  const hc = new T.Mesh(
    new T.SphereGeometry(1.1, 24, 16, 0, 2 * P, 0, 1.65),
    HR,
  );
  hc.scale.set(1, 1.1, 1.05);
  hc.rotation.x = -0.5;
  at(head, hc, 0, 0.05, 0);
  const fr = sp(0.5, HR, 1.4, 0.5, 0.7);
  fr.rotation.z = 0.35;
  at(head, fr, -0.3, 0.68, 0.82);
  limb(root, [-1.3, -0.3, 0.2], [-2.2, -1.6, 0.9], 0.4, OC);
  limb(root, [-2.2, -1.6, 0.9], [-1.3, 1.1, 1.0], 0.33, OC);
  at(root, sp(0.32, SK), -1.25, 1.25, 1.05);
  limb(root, [1.3, -0.3, 0.2], [2.3, -1.6, 0.9], 0.4, OC);
  limb(root, [2.3, -1.6, 0.9], [1.6, -0.5, 1.55], 0.33, OC);
  at(root, sp(0.3, SK), 1.5, -0.4, 1.6);
  const held = sheet(2.6, 3.4, heroT);
  at(root, held, 2.6, 0.5, 1.6);
  root.rotation.set(0.28, -0.3, 0);
  const sm = (t) => {
    t = Math.min(1, Math.max(0, t));
    return t * t * (3 - 2 * t);
  };
  const update = (p) => {
    const e = sm(p),
      k = sm(p - 1);
    S.forEach((s, i) => {
      const d = defs[i],
        f = 0.3 + 0.7 * e;
      s.position.set(d[0] * f, d[1] * f, d[2]);
    });
    folio.rotation.set(
      -0.45 + 0.05 * Math.cos(p * 1.7),
      0.4 + 0.12 * Math.sin(p * 2.1),
      0.05,
    );
    cl.rotation.z = -0.12 + 0.03 * Math.sin(p * 3);
    head.rotation.z = 0.22 * k + 0.03 * Math.sin(p * 5);
    head.rotation.y = -0.12 * k;
    held.rotation.set(0, -0.8 + 0.5 * k, -0.12 + 0.04 * Math.sin(p * 4));
    plc.rotation.z = 0.03 * Math.sin(p * 3);
    DP.forEach((s, i) => {
      s.rotation.z =
        [0.4, -0.5, 0.2, 1.2][i] + (1 - k) * 0.15 * (i % 2 ? 1 : -1);
    });
    root.rotation.y = -0.3 + 0.05 * Math.sin(p * 1.3);
    return p;
  };
  return { papers, office, update };
};
