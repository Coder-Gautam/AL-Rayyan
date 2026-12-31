/**
 * Al Rayyan - Our Services 2-by-2 Paired 3D Showcase Carousel
 * Renders 6 interactive Three.js product discipline models in 3 synchronized pairs (2 visible at a time).
 * Supports drag-to-rotate on each 3D stage, smooth scale transitions, auto-advance, and hover pause.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", initServices3DCarousel);

  function initServices3DCarousel() {
    var section = document.getElementById("services");
    var carousel = document.getElementById("services3dCarousel");
    if (!section || !carousel) return;

    var slotEls = [
      document.getElementById("svcSlotA"),
      document.getElementById("svcSlotB")
    ];
    var prevBtn = document.getElementById("svcPrevBtn");
    var nextBtn = document.getElementById("svcNextBtn");
    var dotsWrap = document.getElementById("svcPairDots");

    if (!slotEls[0] || !slotEls[1]) return;

    var reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!window.THREE) {
      slotEls.forEach(function (el) { el.classList.add("no-3d"); });
      return;
    }

    var T = window.THREE;

    function createMaterials() {
      return {
        steel: new T.MeshStandardMaterial({ color: 0xc9d1d6, metalness: 1, roughness: 0.2 }),
        brushed: new T.MeshStandardMaterial({ color: 0xc2cad0, metalness: 1, roughness: 0.38 }),
        dark: new T.MeshStandardMaterial({ color: 0x8a949b, metalness: 1, roughness: 0.42 }),
        paint: new T.MeshPhysicalMaterial({ color: 0x0b2036, metalness: 0.1, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3 }),
        teal: new T.MeshPhysicalMaterial({ color: 0x006970, metalness: 0.3, roughness: 0.35, clearcoat: 0.7 }),
        graphite: new T.MeshStandardMaterial({ color: 0x3a3f44, metalness: 0.2, roughness: 0.7 }),
        zinc: new T.MeshStandardMaterial({ color: 0xe7e2c8, metalness: 1, roughness: 0.3 }),
        sheath: new T.MeshStandardMaterial({ color: 0x1d2227, metalness: 0, roughness: 0.55 }),
        grey: new T.MeshStandardMaterial({ color: 0x9aa1a6, metalness: 0, roughness: 0.6 }),
        copper: new T.MeshStandardMaterial({ color: 0xd08a55, metalness: 1, roughness: 0.28 }),
        blue: new T.MeshStandardMaterial({ color: 0x2d62b8, roughness: 0.4 }),
        brown: new T.MeshStandardMaterial({ color: 0x7a4a2a, roughness: 0.4 }),
        black: new T.MeshStandardMaterial({ color: 0x222222, roughness: 0.4 }),
        greyc: new T.MeshStandardMaterial({ color: 0x8c8f92, roughness: 0.4 })
      };
    }

    function ringProfile(ri, ro, t) {
      return [
        new T.Vector2(ri, -t / 2),
        new T.Vector2(ro, -t / 2),
        new T.Vector2(ro, t / 2),
        new T.Vector2(ri, t / 2),
        new T.Vector2(ri, -t / 2)
      ];
    }

    function lathe(pts, mat, seg) {
      return new T.Mesh(new T.LatheGeometry(pts, seg || 96), mat);
    }

    function tube(ri, ro, len, mat) {
      return lathe(ringProfile(ri, ro, len), mat);
    }

    function flangeDisc(R, bore, thick, holes, hr, bc, mat) {
      var s = new T.Shape();
      s.absarc(0, 0, R, 0, Math.PI * 2, false);
      var h0 = new T.Path();
      h0.absarc(0, 0, bore, 0, Math.PI * 2, true);
      s.holes.push(h0);
      for (var i = 0; i < holes; i++) {
        var a = (i / holes) * Math.PI * 2 + Math.PI / holes;
        var p = new T.Path();
        p.absarc(Math.cos(a) * bc, Math.sin(a) * bc, hr, 0, Math.PI * 2, true);
        s.holes.push(p);
      }
      var geo = new T.ExtrudeGeometry(s, {
        depth: thick,
        bevelEnabled: true,
        bevelSize: 0.014,
        bevelThickness: 0.014,
        bevelSegments: 2,
        curveSegments: 72
      });
      geo.translate(0, 0, -thick / 2);
      return new T.Mesh(geo, mat);
    }

    function hexNut(r, h, mat, M) {
      var n = new T.Mesh(new T.CylinderGeometry(r, r, h, 6, 1), mat);
      var c = new T.Mesh(new T.CylinderGeometry(r * 0.78, r * 0.78, h * 1.02, 32), M.dark);
      c.scale.set(0.001, 1, 0.001);
      n.add(c);
      return n;
    }

    function mkPipes(M) {
      var G = new T.Group();
      [
        [0.42, 0.36, 2.9, 0, 0, M.steel],
        [0.3, 0.255, 2.6, -0.5, 0.62, M.brushed],
        [0.3, 0.255, 2.6, 0.5, 0.62, M.brushed]
      ].forEach(function (p) {
        var m = tube(p[1], p[0], p[2], p[5]);
        m.rotation.z = Math.PI / 2;
        m.position.set(0, p[4] - 0.35, p[3] - (p[4] ? 0.1 : 0));
        G.add(m);
      });
      G.scale.setScalar(1.02);
      G.position.set(0, 0.04, 0);
      G.rotation.set(0.22, -1.0, 0);
      return G;
    }

    function mkElbow(M) {
      var G = new T.Group();
      var R = 0.85, r = 0.38, ri = 0.32;
      G.add(new T.Mesh(new T.TorusGeometry(R, r, 64, 120, Math.PI / 2), M.steel));
      var innerMat = M.dark.clone();
      innerMat.side = T.BackSide;
      G.add(new T.Mesh(new T.TorusGeometry(R, ri, 48, 120, Math.PI / 2), innerMat));
      var e1Mat = M.brushed.clone();
      e1Mat.side = T.DoubleSide;
      var e1 = new T.Mesh(new T.RingGeometry(ri, r, 64), e1Mat);
      e1.rotation.x = Math.PI / 2;
      e1.position.set(R, 0, 0);
      G.add(e1);
      var e2 = e1.clone();
      e2.rotation.set(0, Math.PI / 2, 0);
      e2.position.set(0, R, 0);
      G.add(e2);
      G.position.set(-0.425, -0.425, 0);
      var W = new T.Group();
      W.add(G);
      W.scale.setScalar(1.18);
      W.rotation.set(0.25, -0.25, 0);
      return W;
    }

    function mkFlange(M) {
      var G = new T.Group();
      G.add(flangeDisc(1.0, 0.36, 0.24, 8, 0.085, 0.78, M.steel));
      var rf = lathe(
        [new T.Vector2(0.36, 0), new T.Vector2(0.56, 0), new T.Vector2(0.56, 0.05), new T.Vector2(0.36, 0.05)],
        M.brushed
      );
      rf.rotation.x = -Math.PI / 2;
      rf.position.z = 0.13;
      G.add(rf);
      var hub = lathe(
        [new T.Vector2(0.36, 0), new T.Vector2(0.62, 0), new T.Vector2(0.47, 0.5), new T.Vector2(0.43, 0.82), new T.Vector2(0.36, 0.82)],
        M.steel
      );
      hub.rotation.x = -Math.PI / 2;
      hub.scale.y = -1;
      hub.position.z = -0.12;
      G.add(hub);
      var boreMat = M.dark.clone();
      boreMat.side = T.BackSide;
      var bore = lathe([new T.Vector2(0.36, 0.82), new T.Vector2(0.36, -0.2)], boreMat);
      bore.rotation.x = -Math.PI / 2;
      bore.scale.y = -1;
      bore.position.z = -0.12;
      G.add(bore);
      G.rotation.set(0.25, 0.75, 0);
      return G;
    }

    function mkValve(M) {
      var G = new T.Group();
      var body = new T.Mesh(new T.SphereGeometry(0.5, 64, 48), M.paint);
      body.scale.set(1.05, 1.05, 0.9);
      G.add(body);
      var neck = tube(0.26, 0.33, 1.4, M.paint);
      neck.rotation.z = Math.PI / 2;
      G.add(neck);
      [-0.72, 0.72].forEach(function (x) {
        var f = flangeDisc(0.6, 0.26, 0.13, 8, 0.05, 0.47, M.paint);
        f.rotation.y = Math.PI / 2;
        f.position.x = x;
        G.add(f);
        var rf = flangeDisc(0.4, 0.26, 0.03, 0, 0, 0, M.brushed);
        rf.rotation.y = Math.PI / 2;
        rf.position.x = x + (x > 0 ? 0.08 : -0.08);
        G.add(rf);
      });
      var bon = new T.Mesh(new T.CylinderGeometry(0.24, 0.3, 0.62, 64), M.paint);
      bon.position.y = 0.68;
      G.add(bon);
      var bf = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.1, 64), M.paint);
      bf.position.y = 0.42;
      G.add(bf);
      for (var i = 0; i < 8; i++) {
        var a = (i / 8) * Math.PI * 2;
        var b = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 0.16, 16), M.steel);
        b.position.set(Math.cos(a) * 0.35, 0.45, Math.sin(a) * 0.35);
        G.add(b);
      }
      var yoke = new T.Mesh(new T.CylinderGeometry(0.2, 0.24, 0.16, 48), M.paint);
      yoke.position.y = 1.02;
      G.add(yoke);
      var stem = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, 0.75, 24), M.steel);
      stem.position.y = 1.4;
      G.add(stem);
      var wheel = new T.Group();
      wheel.position.y = 1.55;
      var rim = new T.Mesh(new T.TorusGeometry(0.46, 0.045, 24, 96), M.teal);
      rim.rotation.x = Math.PI / 2;
      wheel.add(rim);
      for (var k = 0; k < 4; k++) {
        var sp = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, 0.9, 12), M.teal);
        sp.rotation.z = Math.PI / 2;
        sp.rotation.y = (k * Math.PI) / 4;
        wheel.add(sp);
      }
      wheel.add(new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 0.1, 24), M.teal));
      G.add(wheel);
      G.userData.wheel = wheel;
      G.scale.setScalar(0.78);
      G.position.y = -0.42;
      G.rotation.set(0.18, -0.6, 0);
      return G;
    }

    function mkGasket(M) {
      var G = new T.Group();
      G.add(lathe(ringProfile(0.8, 1.02, 0.07), M.zinc));
      for (var i = 0; i < 12; i++) {
        var r0 = 0.52 + i * 0.0233;
        G.add(lathe(ringProfile(r0, r0 + 0.0233, 0.11), i % 2 ? M.graphite : M.steel));
      }
      G.add(lathe(ringProfile(0.44, 0.52, 0.07), M.brushed));
      G.scale.setScalar(1.22);
      G.rotation.set(1.05, 0, 0.25);
      G.position.set(0, 0, 0);
      return G;
    }

    function mkCable(M) {
      var G = new T.Group();
      function seg(r, x0, x1, mat) {
        var c = new T.Mesh(new T.CylinderGeometry(r, r, x1 - x0, 64), mat);
        c.rotation.z = Math.PI / 2;
        c.position.x = (x0 + x1) / 2;
        G.add(c);
        return c;
      }
      seg(0.44, -1.7, 0.05, M.sheath);
      seg(0.4, 0.05, 0.45, M.steel);
      seg(0.35, 0.45, 0.8, M.grey);
      var cols = [M.blue, M.brown, M.black, M.greyc];
      for (var i = 0; i < 4; i++) {
        var a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        var y = Math.cos(a) * 0.15;
        var z = Math.sin(a) * 0.15;
        var c = new T.Mesh(new T.CylinderGeometry(0.12, 0.12, 0.55 + i * 0.08, 48), cols[i]);
        c.rotation.z = Math.PI / 2;
        c.position.set(0.8 + (0.55 + i * 0.08) / 2, y, z);
        G.add(c);
        var cu = new T.Mesh(new T.CylinderGeometry(0.075, 0.075, 0.28, 32), M.copper);
        cu.rotation.z = Math.PI / 2;
        cu.position.set(0.8 + 0.55 + i * 0.08 + 0.14, y, z);
        G.add(cu);
      }
      G.position.set(-0.2, -0.1, 0);
      G.rotation.set(0.3, -0.55, 0.08);
      return G;
    }

    function mkBallValve(M) {
      var G = new T.Group();
      var body = new T.Mesh(new T.SphereGeometry(0.46, 64, 48), M.steel);
      body.scale.set(1.15, 0.95, 0.95);
      G.add(body);
      var neck = tube(0.22, 0.32, 1.3, M.brushed);
      neck.rotation.z = Math.PI / 2;
      G.add(neck);
      [-0.66, 0.66].forEach(function (x) {
        var f = flangeDisc(0.56, 0.22, 0.12, 4, 0.055, 0.43, M.steel);
        f.rotation.y = Math.PI / 2;
        f.position.x = x;
        G.add(f);
      });
      var st = new T.Mesh(new T.CylinderGeometry(0.11, 0.13, 0.36, 32), M.brushed);
      st.position.y = 0.56;
      G.add(st);
      var pad = new T.Mesh(new T.BoxGeometry(0.34, 0.06, 0.34), M.steel);
      pad.position.y = 0.44;
      G.add(pad);
      var lever = new T.Mesh(new T.BoxGeometry(1.35, 0.06, 0.16), M.teal);
      lever.position.set(0.55, 0.76, 0);
      G.add(lever);
      var grip = new T.Mesh(new T.BoxGeometry(0.5, 0.12, 0.22), M.teal);
      grip.position.set(1.05, 0.76, 0);
      G.add(grip);
      var nut = hexNut(0.12, 0.08, M.steel, M);
      nut.position.y = 0.82;
      G.add(nut);
      G.scale.setScalar(1.12);
      G.position.set(-0.2, -0.12, 0);
      G.rotation.set(0.3, -0.55, 0);
      return G;
    }

    function mkStudBolts(M) {
      var G = new T.Group();
      function stud(len) {
        var S = new T.Group();
        var rod = new T.Mesh(new T.CylinderGeometry(0.12, 0.12, len, 32), M.dark);
        rod.rotation.z = Math.PI / 2;
        S.add(rod);
        var th = new T.TorusGeometry(0.122, 0.016, 8, 32);
        for (var x = -len / 2 + 0.06; x < len / 2 - 0.04; x += 0.055) {
          var t = new T.Mesh(th, M.dark);
          t.rotation.y = Math.PI / 2;
          t.rotation.x = 0.12;
          t.position.x = x;
          S.add(t);
        }
        [-len / 2 + 0.45, len / 2 - 0.45].forEach(function (x) {
          var n = hexNut(0.24, 0.24, M.steel, M);
          n.rotation.z = Math.PI / 2;
          n.position.x = x;
          S.add(n);
        });
        return S;
      }
      var a = stud(2.4);
      a.position.set(0, 0.15, 0.25);
      G.add(a);
      var b = stud(2.0);
      b.position.set(0.1, -0.35, -0.35);
      b.rotation.y = 0.25;
      G.add(b);
      G.scale.setScalar(1.12);
      G.position.y = -0.05;
      G.rotation.set(0.35, -0.5, 0.12);
      return G;
    }

    function mkYStrainer(M) {
      var G = new T.Group();
      var run = tube(0.24, 0.3, 1.5, M.brushed);
      run.rotation.z = Math.PI / 2;
      G.add(run);
      var bulge = new T.Mesh(new T.SphereGeometry(0.36, 48, 32), M.brushed);
      bulge.scale.set(1.2, 1, 1);
      G.add(bulge);
      [-0.78, 0.78].forEach(function (x) {
        var f = flangeDisc(0.52, 0.24, 0.12, 8, 0.045, 0.41, M.steel);
        f.rotation.y = Math.PI / 2;
        f.position.x = x;
        G.add(f);
      });
      var leg = new T.Group();
      leg.rotation.z = Math.PI / 4 + Math.PI;
      leg.position.set(0.02, -0.05, 0);
      var lg = new T.Mesh(new T.CylinderGeometry(0.26, 0.28, 0.95, 48), M.brushed);
      lg.position.y = 0.5;
      leg.add(lg);
      var cap = new T.Mesh(new T.CylinderGeometry(0.36, 0.36, 0.12, 48), M.steel);
      cap.position.y = 0.98;
      leg.add(cap);
      var plug = hexNut(0.1, 0.12, M.dark, M);
      plug.position.y = 1.1;
      leg.add(plug);
      for (var i = 0; i < 6; i++) {
        var a = (i / 6) * Math.PI * 2;
        var bo = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.16, 12), M.dark);
        bo.position.set(Math.cos(a) * 0.3, 0.98, Math.sin(a) * 0.3);
        leg.add(bo);
      }
      G.add(leg);
      G.position.set(0, 0.05, 0);
      G.rotation.set(0.2, -0.5, 0);
      return G;
    }

    function mkCableTray(M) {
      var G = new T.Group();
      var L = 3.0;
      [-0.52, 0.52].forEach(function (z) {
        var web = new T.Mesh(new T.BoxGeometry(L, 0.34, 0.035), M.zinc);
        web.position.set(0, 0, z);
        G.add(web);
        [-0.17, 0.17].forEach(function (y) {
          var lip = new T.Mesh(new T.BoxGeometry(L, 0.035, 0.12), M.zinc);
          lip.position.set(0, y, z + (z > 0 ? -0.06 : 0.06));
          G.add(lip);
        });
      });
      for (var x = -L / 2 + 0.2; x < L / 2; x += 0.34) {
        var r = new T.Mesh(new T.BoxGeometry(0.09, 0.05, 1.04), M.zinc);
        r.position.set(x, -0.12, 0);
        G.add(r);
      }
      G.scale.setScalar(0.72);
      G.position.y = -0.15;
      G.rotation.set(0.55, -0.45, 0);
      return G;
    }

    function mkIBeam() {
      var w = 0.8, d = 1.0, tw = 0.09, tf = 0.12;
      var s = new T.Shape();
      s.moveTo(-w / 2, -d / 2);
      s.lineTo(w / 2, -d / 2);
      s.lineTo(w / 2, -d / 2 + tf);
      s.lineTo(tw / 2 + 0.05, -d / 2 + tf);
      s.quadraticCurveTo(tw / 2, -d / 2 + tf, tw / 2, -d / 2 + tf + 0.05);
      s.lineTo(tw / 2, d / 2 - tf - 0.05);
      s.quadraticCurveTo(tw / 2, d / 2 - tf, tw / 2 + 0.05, d / 2 - tf);
      s.lineTo(w / 2, d / 2 - tf);
      s.lineTo(w / 2, d / 2);
      s.lineTo(-w / 2, d / 2);
      s.lineTo(-w / 2, d / 2 - tf);
      s.lineTo(-tw / 2 - 0.05, d / 2 - tf);
      s.quadraticCurveTo(-tw / 2, d / 2 - tf, -tw / 2, d / 2 - tf - 0.05);
      s.lineTo(-tw / 2, -d / 2 + tf + 0.05);
      s.quadraticCurveTo(-tw / 2, -d / 2 + tf, -tw / 2 - 0.05, -d / 2 + tf);
      s.lineTo(-w / 2, -d / 2 + tf);
      s.closePath();
      var geo = new T.ExtrudeGeometry(s, {
        depth: 2.4,
        bevelEnabled: true,
        bevelSize: 0.01,
        bevelThickness: 0.01,
        curveSegments: 12
      });
      geo.translate(0, 0, -1.2);
      var mill = new T.MeshStandardMaterial({ color: 0x59636b, metalness: 0.85, roughness: 0.48 });
      var G = new T.Group();
      G.add(new T.Mesh(geo, mill));
      G.scale.setScalar(1.12);
      G.position.set(0, 0, 0);
      G.rotation.set(0.35, -0.85, 0);
      return G;
    }

    function mkHelmet(M) {
      var G = new T.Group();
      var white = new T.MeshPhysicalMaterial({
        color: 0xf3f3f0,
        metalness: 0,
        roughness: 0.28,
        clearcoat: 1,
        clearcoatRoughness: 0.12
      });
      var shell = new T.Mesh(new T.SphereGeometry(0.72, 72, 48, 0, Math.PI * 2, 0, Math.PI / 2), white);
      shell.scale.set(1, 0.95, 1.22);
      G.add(shell);
      var brim = lathe(
        [new T.Vector2(0.7, 0), new T.Vector2(0.9, -0.05), new T.Vector2(0.9, -0.08), new T.Vector2(0.7, -0.04)],
        white,
        96
      );
      brim.scale.set(1, 1, 1.28);
      brim.position.z = 0.08;
      G.add(brim);
      var ridge = new T.Mesh(new T.TorusGeometry(0.7, 0.045, 16, 96, Math.PI), M.teal);
      ridge.rotation.y = Math.PI / 2;
      ridge.scale.set(1.22, 0.96, 1);
      G.add(ridge);
      var band = new T.Mesh(
        new T.CylinderGeometry(0.73, 0.74, 0.07, 72, 1, true),
        new T.MeshStandardMaterial({ color: 0x2a2f35, roughness: 0.6, side: T.DoubleSide })
      );
      band.scale.set(1, 1, 1.22);
      band.position.y = 0.03;
      G.add(band);
      G.scale.setScalar(1.22);
      G.position.set(0, -0.26, 0);
      G.rotation.set(0.42, -0.7, 0);
      return G;
    }

    var ALL_ITEMS = [
      {
        mk: mkGasket,
        name: "Electrical & Instrumentation Bulk",
        cat: "Power & instrument cables, cable trays, glands & fittings",
        href: "products.html#electrical-instrumentation",
        hidden: true // Temporarily hidden from Solutions We Provide carousel
      },
      {
        mk: mkPipes,
        name: "Piping Bulk Materials",
        cat: "Seamless & welded pipes, fittings, flanges & gaskets",
        href: "products.html#piping-bulk"
      },
      {
        mk: mkBallValve,
        name: "Piping Specialties",
        cat: "Manual, actuated & control valves and inline specialties",
        href: "products.html#piping-specialties"
      },
      {
        mk: mkElbow,
        name: "Equipment & Engineered Packages",
        cat: "Strainers, filtration skids & custom process packages",
        href: "products.html#equipment-packages"
      },
      {
        mk: mkIBeam,
        name: "Structural Steel",
        cat: "Beams, sections, plates, angles & fabricated steel",
        href: "products.html#structural-steel"
      },
      {
        mk: mkHelmet,
        name: "PPE, Industrial Consumables & MRO",
        cat: "Safety gear, welding consumables, fasteners & MRO",
        href: "products.html#ppe-mro"
      }
    ];

    var ITEMS = ALL_ITEMS.filter(function (item) {
      return !item.hidden;
    });

    var PAIRS = [];
    for (var p = 0; p < ITEMS.length; p += 2) {
      var rightIdx = p + 1 < ITEMS.length ? p + 1 : 0;
      PAIRS.push([p, rightIdx]);
    }

    var isAnyDragging = false;

    function createSlotStage(slotEl, itemIndices) {
      var canvas = slotEl.querySelector(".svc-3d-canvas");
      var capEl = slotEl.querySelector(".svc-3d-cap");
      var nameEl = slotEl.querySelector(".svc-3d-name");
      var catEl = slotEl.querySelector(".svc-3d-cat");
      var linkEl = slotEl.querySelector(".svc-3d-link");

      var renderer;
      try {
        renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
      } catch (e) {
        slotEl.classList.add("no-3d");
        return null;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputEncoding = T.sRGBEncoding;
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.95;
      renderer.setClearColor(0x000000, 0);

      var scene = new T.Scene();
      var lookTarget = new T.Vector3(0, -0.02, 0);
      var camera = new T.PerspectiveCamera(28, 1, 0.1, 100);
      camera.position.set(0, 0.65, 4.9);
      camera.lookAt(lookTarget);

      // Studio environment lighting for crisp metallic reflections
      (function () {
        var env = new T.Scene();
        env.add(new T.Mesh(new T.BoxGeometry(12, 8, 12), new T.MeshBasicMaterial({ color: 0x4f5960, side: T.BackSide })));
        function panel(w, h, x, y, z, rx, ry, k, tint) {
          var mat = new T.MeshBasicMaterial({ color: tint || 0xffffff });
          mat.color.multiplyScalar(k);
          var mesh = new T.Mesh(new T.PlaneGeometry(w, h), mat);
          mesh.position.set(x, y, z);
          mesh.rotation.set(rx, ry, 0);
          env.add(mesh);
        }
        panel(6, 2.2, 0, 3.9, 0, Math.PI / 2, 0, 2.6);
        panel(1.1, 6, -5.9, 0.5, -1, 0, Math.PI / 2, 3.4);
        panel(0.6, 6, -5.9, 0.5, 2.2, 0, Math.PI / 2, 2.2);
        panel(1.6, 5, 5.9, 0.5, 1, 0, -Math.PI / 2, 1.5, 0xcff0ea);
        panel(10, 6, 0, -3.9, 0, -Math.PI / 2, 0, 0.12);
        panel(3, 1.2, 1.5, 1.8, 5.9, 0, Math.PI, 0.9);
        var pm = new T.PMREMGenerator(renderer);
        scene.environment = pm.fromScene(env, 0.035).texture;
      })();

      var keyLight = new T.DirectionalLight(0xffffff, 1.5);
      keyLight.position.set(3, 5, 4);
      scene.add(keyLight);
      scene.add(new T.HemisphereLight(0xffffff, 0xcfe3df, 0.28));

      // Contact shadow
      var sc = document.createElement("canvas");
      sc.width = sc.height = 256;
      var g = sc.getContext("2d");
      var grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
      grd.addColorStop(0, "rgba(5, 22, 37, 0.45)");
      grd.addColorStop(0.55, "rgba(5, 22, 37, 0.14)");
      grd.addColorStop(1, "rgba(5, 22, 37, 0)");
      g.fillStyle = grd;
      g.fillRect(0, 0, 256, 256);
      var shadowPlane = new T.Mesh(
        new T.PlaneGeometry(4.2, 1.4),
        new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, depthWrite: false })
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.y = -0.92;
      scene.add(shadowPlane);

      var M = createMaterials();
      var holders = itemIndices.map(function (globalIdx) {
        var holder = new T.Group();
        holder.add(ITEMS[globalIdx].mk(M));
        holder.visible = false;
        holder.scale.setScalar(0.001);
        scene.add(holder);
        return holder;
      });

      var curLocal = 0;
      var prevLocal = -1;
      var tSwitch = performance.now() - 1;
      var drag = false;
      var lastX = 0;
      var userRot = 0;
      var visible = true;

      function setCaption(localIdx) {
        var globalIdx = itemIndices[localIdx];
        var item = ITEMS[globalIdx];
        capEl.classList.remove("in");
        void capEl.offsetWidth;
        nameEl.textContent = item.name;
        catEl.textContent = item.cat;
        linkEl.href = item.href;
        capEl.classList.add("in");
      }

      function showPairIndex(pairIdx) {
        if (pairIdx === curLocal) return;
        prevLocal = curLocal;
        curLocal = pairIdx;
        tSwitch = performance.now();
        userRot = 0;
        holders[curLocal].visible = true;
        holders[curLocal].scale.setScalar(0.001);
        setCaption(curLocal);
      }

      canvas.addEventListener("pointerdown", function (e) {
        drag = true;
        isAnyDragging = true;
        lastX = e.clientX;
        canvas.setPointerCapture(e.pointerId);
      });

      canvas.addEventListener("pointermove", function (e) {
        if (!drag) return;
        userRot += (e.clientX - lastX) * 0.012;
        lastX = e.clientX;
      });

      function endDrag() {
        drag = false;
        isAnyDragging = false;
      }

      canvas.addEventListener("pointerup", endDrag);
      canvas.addEventListener("pointercancel", endDrag);

      function resize() {
        var w = canvas.clientWidth;
        var h = canvas.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w / h < 1.1 ? 5.6 : 4.9;
        camera.lookAt(lookTarget);
        camera.updateProjectionMatrix();
      }

      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
        }, { threshold: 0 }).observe(canvas);
      }

      function ease(x) {
        return 1 - Math.pow(1 - x, 3);
      }

      function render(now) {
        if (!visible || !canvas.clientWidth) return;
        var ratio = renderer.getPixelRatio();
        if (canvas.width !== Math.round(canvas.clientWidth * ratio)) {
          resize();
        }

        var k = ease(Math.min(1, (now - tSwitch) / 700));
        holders.forEach(function (h, i) {
          if (i === curLocal) {
            h.visible = true;
            h.scale.setScalar(Math.max(0.001, k));
          } else if (i === prevLocal && k < 1) {
            h.scale.setScalar(Math.max(0.001, 1 - k));
            h.rotation.y += 0.08;
          } else {
            h.visible = false;
          }
        });

        var activeHolder = holders[curLocal];
        if (!drag) {
          userRot *= 0.985;
        }
        activeHolder.rotation.y = (reduceMotion ? 0 : Math.sin(now / 2600) * 0.55) + userRot;
        activeHolder.position.y = reduceMotion ? 0 : Math.sin(now / 900) * 0.05;

        var wheel = activeHolder.children[0].userData.wheel;
        if (wheel && !reduceMotion) {
          wheel.rotation.y += 0.02;
        }

        renderer.render(scene, camera);
      }

      setCaption(0);
      holders[0].visible = true;
      resize();

      return {
        showPairIndex: showPairIndex,
        resize: resize,
        render: render
      };
    }

    var slotA = createSlotStage(slotEls[0], PAIRS.map(function (pair) { return pair[0]; }));
    var slotB = createSlotStage(slotEls[1], PAIRS.map(function (pair) { return pair[1]; }));

    var currentPair = 0;
    var pairTimer = null;
    var isPaused = false;
    var PAIR_INTERVAL = 5500;

    function updatePairUI(pairIdx) {
      if (dotsWrap) {
        var dots = dotsWrap.querySelectorAll(".svc-pair-dot");
        dots.forEach(function (dot, i) {
          var active = i === pairIdx;
          dot.classList.toggle("is-active", active);
          dot.setAttribute("aria-selected", String(active));
        });
      }
    }

    function goToPair(nextIdx) {
      currentPair = (nextIdx + PAIRS.length) % PAIRS.length;
      if (slotA) slotA.showPairIndex(currentPair);
      if (slotB) slotB.showPairIndex(currentPair);
      updatePairUI(currentPair);
    }

    function resetTimer() {
      clearInterval(pairTimer);
      if (reduceMotion) return;
      pairTimer = setInterval(function () {
        if (!isPaused && !isAnyDragging) {
          goToPair(currentPair + 1);
        }
      }, PAIR_INTERVAL);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goToPair(currentPair - 1);
        resetTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goToPair(currentPair + 1);
        resetTimer();
      });
    }

    if (dotsWrap) {
      dotsWrap.addEventListener("click", function (e) {
        var dot = e.target.closest("[data-pair]");
        if (!dot) return;
        var idx = parseInt(dot.getAttribute("data-pair"), 10);
        if (!isNaN(idx)) {
          goToPair(idx);
          resetTimer();
        }
      });
    }

    carousel.addEventListener("mouseenter", function () { isPaused = true; });
    carousel.addEventListener("mouseleave", function () { isPaused = false; });

    carousel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        goToPair(currentPair - 1);
        resetTimer();
      } else if (e.key === "ArrowRight") {
        goToPair(currentPair + 1);
        resetTimer();
      }
    });

    window.addEventListener("resize", function () {
      if (slotA) slotA.resize();
      if (slotB) slotB.resize();
    });

    function animate(now) {
      requestAnimationFrame(animate);
      if (slotA) slotA.render(now);
      if (slotB) slotB.render(now);
    }

    updatePairUI(0);
    resetTimer();
    requestAnimationFrame(animate);
  }
})();

