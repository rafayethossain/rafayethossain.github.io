(function () {
  var canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var hero = canvas.closest('.intro-header');
  if (!hero) return;

  function loadThree(cb) {
    if (window.THREE) { cb(); return; }
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';
    s.async = true;
    s.onload = cb;
    s.onerror = function () { /* fail silently: cover image remains */ };
    document.head.appendChild(s);
  }

  function init() {
    var THREE = window.THREE;
    if (!THREE) return;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    } catch (e) {
      return; // no WebGL: keep cover image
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
        if (renderer.setClearColor) renderer.setClearColor(0x000000, 0);
      } else {
        ambient.color.setHex(0xFBF8F1); ambient.intensity = 0.8;
        key.color.setHex(0x5C4594); key.intensity = 0.55;
        fill.color.setHex(0xA85C34); fill.intensity = 0.18;
        materialA.color.setHex(0x5C4594); materialA.opacity = 0.20;
        materialB.color.setHex(0xA85C34); materialB.opacity = 0.16;
        materialC.color.setHex(0x412F6B); materialC.opacity = 0.13;
        pMat.color.setHex(0x5C4594); pMat.opacity = 0.28;
        if (renderer.setClearColor) renderer.setClearColor(0x000000, 0);
      }
      materialA.needsUpdate = materialB.needsUpdate = materialC.needsUpdate = pMat.needsUpdate = true;
    }

    var shapes = [];
    function addShape(geo, mat, x, y, z, s) {
      var m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      m.scale.setScalar(s);
      m.userData = { rx: (Math.random() - 0.5) * 0.003, ry: (Math.random() - 0.5) * 0.004, bx: x, by: y, t: Math.random() * Math.PI * 2 };
      group.add(m);
      shapes.push(m);
    }

    var ico = new THREE.IcosahedronGeometry(1.6, 0);
    var oct = new THREE.OctahedronGeometry(1.2, 0);
    var tor = new THREE.TorusGeometry(1.3, 0.28, 10, 28);

    addShape(ico, materialA, -6.5, 1.8, -2, 1.0);
    addShape(oct, materialB, 6.2, -1.2, -1, 1.1);
    addShape(tor, materialC, 0.5, 2.8, -4, 1.0);
    addShape(ico, materialB, 3.8, 2.2, -3, 0.6);
    addShape(oct, materialA, -2.8, -2.6, -3, 0.75);
    addShape(tor, materialA, -8.2, -1.5, -5, 0.7);

    // subtle particles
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

    applyTheme();
    document.addEventListener('themechange', function () { applyTheme(); });

    var width = 0, height = 0, raf = null, running = false;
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
      for (var i = 0; i < shapes.length; i++) {
        var m = shapes[i];
        m.rotation.x += m.userData.rx;
        m.rotation.y += m.userData.ry;
        m.position.y = m.userData.by + Math.sin(time * 0.35 + m.userData.t) * 0.35;
        m.position.x = m.userData.bx + Math.cos(time * 0.2 + m.userData.t) * 0.15;
      }
      points.rotation.y = time * 0.01;
      renderer.render(scene, camera);
    }

    function start() {
      if (running) return;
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
