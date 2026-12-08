(function () {
  var canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var prefersReduced = function () { return !!(reduceQuery && reduceQuery.matches); };
  if (prefersReduced()) return;

  var hero = canvas.closest('.intro-header');
  if (!hero) return;

  function loadThree(cb) {
    if (window.THREE) { cb(); return; }
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';
    s.async = true;
    s.onload = cb;
    s.onerror = function () { /* fail silently: themed background remains */ };
    document.head.appendChild(s);
  }

  function init() {
    var THREE = window.THREE;
    if (!THREE || prefersReduced()) return;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    } catch (e) {
      return; // no WebGL: keep themed background
    }

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 18);

    var ambient = new THREE.AmbientLight(0xF4EFE4, 0.7);
    scene.add(ambient);
    var key = new THREE.DirectionalLight(0xC9B9F2, 0.8);
    key.position.set(4, 6, 8);
    scene.add(key);
    var fill = new THREE.DirectionalLight(0xC98A52, 0.25);
    fill.position.set(-6, -2, 4);
    scene.add(fill);

    var group = new THREE.Group();
    scene.add(group);

    var materialA = new THREE.MeshStandardMaterial({ color: 0xBEB3D4, roughness: 0.45, metalness: 0.15, transparent: true, opacity: 0.55, wireframe: true });
    var materialB = new THREE.MeshStandardMaterial({ color: 0xC98A52, roughness: 0.5, metalness: 0.1, transparent: true, opacity: 0.35, wireframe: true });
    var materialC = new THREE.MeshStandardMaterial({ color: 0xEAE1CF, roughness: 0.6, metalness: 0.05, transparent: true, opacity: 0.25, wireframe: true });

    var pGeo = new THREE.BufferGeometry();
    var count = 70;
    var pos = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = -2 - Math.random() * 8;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var pMat = new THREE.PointsMaterial({ color: 0xE7DFF6, size: 0.06, transparent: true, opacity: 0.55 });
    var points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    function applyTheme() {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (dark) {
        ambient.color.setHex(0xD8D0EC); ambient.intensity = 0.5;
        key.color.setHex(0xC9B9F2); key.intensity = 0.95;
        fill.color.setHex(0xE0A56A); fill.intensity = 0.18;
        materialA.color.setHex(0xD0C2F2); materialA.opacity = 0.34;
        materialB.color.setHex(0xE0A56A); materialB.opacity = 0.24;
        materialC.color.setHex(0x9A86CF); materialC.opacity = 0.20;
        pMat.color.setHex(0xE6DFF7); pMat.opacity = 0.40;
      } else {
        ambient.color.setHex(0xFBF8F1); ambient.intensity = 0.8;
        key.color.setHex(0x5C4594); key.intensity = 0.55;
        fill.color.setHex(0xA85C34); fill.intensity = 0.18;
        materialA.color.setHex(0x5C4594); materialA.opacity = 0.20;
        materialB.color.setHex(0xA85C34); materialB.opacity = 0.16;
        materialC.color.setHex(0x412F6B); materialC.opacity = 0.13;
        pMat.color.setHex(0x5C4594); pMat.opacity = 0.28;
      }
      if (renderer.setClearColor) renderer.setClearColor(0x000000, 0);
      materialA.needsUpdate = materialB.needsUpdate = materialC.needsUpdate = pMat.needsUpdate = true;
    }

    var shapes = [];
    function addShape(geo, mat, x, y, z, s) {
      var m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.scale.setScalar(s);
      m.userData = { rx: (Math.random() - 0.5) * 0.0025, ry: (Math.random() - 0.5) * 0.0035, bx: x, by: y, t: Math.random() * Math.PI * 2 };
      group.add(m);
      shapes.push(m);
    }

    var ico = new THREE.IcosahedronGeometry(1.6, 0);
    var oct = new THREE.OctahedronGeometry(1.2, 0);
    var tor = new THREE.TorusGeometry(1.3, 0.28, 10, 28);

    addShape(ico, materialA, -8.8, 1.6, -2, 1.0);
    addShape(oct, materialB, 8.6, -1.2, -1, 1.05);
    addShape(tor, materialC, -6.2, -2.4, -4, 0.9);
    addShape(ico, materialB, 6.8, 2.3, -3, 0.65);
    addShape(oct, materialA, -10.2, -0.8, -5, 0.72);
    addShape(tor, materialA, 10.0, 0.8, -5, 0.72);

    applyTheme();
    document.addEventListener('themechange', function () { applyTheme(); });

    var width = 0, height = 0, raf = null, running = false;
    var pointer = { x: 0, y: 0, tx: 0, ty: 0, enabled: false };

    function updatePointer(e) {
      var rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 1.2;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8;
    }

    var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (finePointer && !prefersReduced()) {
      pointer.enabled = true;
      hero.addEventListener('pointermove', updatePointer, { passive: true });
      hero.addEventListener('pointerleave', function () { pointer.tx = 0; pointer.ty = 0; }, { passive: true });
    }

    function resize() {
      var rect = hero.getBoundingClientRect();
      var w = Math.floor(rect.width);
      var h = Math.floor(rect.height);
      if (!w || !h) return;
      if (w === width && h === height) return;
      width = w; height = h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    function frame(t) {
      if (!running) return;
      raf = window.requestAnimationFrame(frame);
      var time = t * 0.001;

      pointer.x += (pointer.tx - pointer.x) * 0.025;
      pointer.y += (pointer.ty - pointer.y) * 0.025;

      for (var i = 0; i < shapes.length; i++) {
        var m = shapes[i];
        m.rotation.x += m.userData.rx;
        m.rotation.y += m.userData.ry;
        m.position.y = m.userData.by + Math.sin(time * 0.32 + m.userData.t) * 0.32;
        m.position.x = m.userData.bx + Math.cos(time * 0.18 + m.userData.t) * 0.14;
      }

      group.rotation.y = pointer.enabled ? pointer.x * 0.18 : Math.sin(time * 0.08) * 0.05;
      group.rotation.x = pointer.enabled ? -pointer.y * 0.12 : Math.cos(time * 0.06) * 0.02;
      points.rotation.y = time * 0.01 + (pointer.enabled ? pointer.x * 0.04 : 0);
      points.position.x = pointer.enabled ? pointer.x * 0.4 : 0;
      points.position.y = pointer.enabled ? -pointer.y * 0.2 : 0;

      renderer.render(scene, camera);
    }

    function start() {
      if (running || prefersReduced()) return;
      running = true;
      resize();
      raf = window.requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      if (raf) { window.cancelAnimationFrame(raf); raf = null; }
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries[0] && entries[0].isIntersecting) start(); else stop();
      }, { threshold: 0.05 });
      io.observe(hero);
    } else {
      start();
    }

    function handleReduceChange(e) {
      if (e.matches) {
        stop();
        canvas.style.display = 'none';
      } else {
        canvas.style.display = '';
        start();
      }
    }
    if (reduceQuery && typeof reduceQuery.addEventListener === 'function') {
      reduceQuery.addEventListener('change', handleReduceChange);
    } else if (reduceQuery && typeof reduceQuery.addListener === 'function') {
      reduceQuery.addListener(handleReduceChange);
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();
    start();
  }

  if ('requestIdleCallback' in window) {
    requestIdleCallback(function () { loadThree(init); }, { timeout: 1200 });
  } else {
    setTimeout(function () { loadThree(init); }, 300);
  }
})();
