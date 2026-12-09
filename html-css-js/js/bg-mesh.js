(function () {
  'use strict';

  var canvas = document.getElementById('bg');
  if (!canvas || typeof THREE === 'undefined') return;

  var root = document.documentElement;
  var motionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  function isDarkTheme() {
    return root.getAttribute('data-theme') !== 'light';
  }

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    if (!renderer.getContext()) return;
    renderer.setClearColor(0x000000, 0);
  } catch (err) {
    return;
  }

  var width = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1);
  var height = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 1);
  var isMobile = width < 700;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 200);
  camera.position.z = 40;

  var sceneGroup = new THREE.Group();
  scene.add(sceneGroup);

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  // Drifting network nodes (56 desktop, 36 < 700px; 6 larger accent nodes)
  var MAX_NODES = 56;
  var MOBILE_NODES = 36;
  var LARGE_COUNT = 6;
  var SMALL_MAX = MAX_NODES - LARGE_COUNT;
  var LINK_DISTANCE = 12;
  var LINK_DIST_SQ = LINK_DISTANCE * LINK_DISTANCE;
  var MAX_SEGMENTS = 700;

  var bounds = {
    x: isMobile ? Math.max(14, Math.min(26, 22 * (width / height))) : 32,
    y: 20,
    z: isMobile ? 8 : 11
  };

  var nodeData = [];
  for (var i = 0; i < MAX_NODES; i++) {
    nodeData.push({
      x: rand(-bounds.x, bounds.x),
      y: rand(-bounds.y, bounds.y),
      z: rand(-bounds.z, bounds.z),
      vx: rand(-1.35, 1.35) || 0.65,
      vy: rand(-1.05, 1.05) || 0.55,
      vz: rand(-0.7, 0.7) || 0.35
    });
  }

  var largeNodePositions = new Float32Array(LARGE_COUNT * 3);
  var largeNodeGeo = new THREE.BufferGeometry();
  var largeNodeAttr = new THREE.BufferAttribute(largeNodePositions, 3);
  largeNodeAttr.setUsage(THREE.DynamicDrawUsage);
  largeNodeGeo.setAttribute('position', largeNodeAttr);

  var largeNodeMat = new THREE.PointsMaterial({
    color: 0xffb347,
    size: 0.9,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
    depthWrite: false
  });
  var largeNodePoints = new THREE.Points(largeNodeGeo, largeNodeMat);
  sceneGroup.add(largeNodePoints);

  var smallNodePositions = new Float32Array(SMALL_MAX * 3);
  var smallNodeGeo = new THREE.BufferGeometry();
  var smallNodeAttr = new THREE.BufferAttribute(smallNodePositions, 3);
  smallNodeAttr.setUsage(THREE.DynamicDrawUsage);
  smallNodeGeo.setAttribute('position', smallNodeAttr);

  var smallNodeMat = new THREE.PointsMaterial({
    color: 0xf7b54f,
    size: 0.45,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
    depthWrite: false
  });
  var smallNodePoints = new THREE.Points(smallNodeGeo, smallNodeMat);
  sceneGroup.add(smallNodePoints);

  // Preallocated line segment buffer updated via setDrawRange
  var linePositions = new Float32Array(MAX_SEGMENTS * 2 * 3);
  var lineGeo = new THREE.BufferGeometry();
  var lineAttr = new THREE.BufferAttribute(linePositions, 3);
  lineAttr.setUsage(THREE.DynamicDrawUsage);
  lineGeo.setAttribute('position', lineAttr);
  lineGeo.setDrawRange(0, 0);

  var lineMat = new THREE.LineBasicMaterial({
    color: 0xf5a83a,
    transparent: true,
    opacity: 0.28,
    depthWrite: false
  });
  var lineMesh = new THREE.LineSegments(lineGeo, lineMat);
  sceneGroup.add(lineMesh);

  // Four slowly rotating wireframe icospheres framing left and right side margins
  var icoSpecs = [
    { radius: 4.8, color: 0xf5a83a, opacity: 0.34, pos: [-31, 11, -4], rx: 0.11, ry: 0.16 },
    { radius: 3.5, color: 0xffcf7a, opacity: 0.45, pos: [-29, -11, 2], rx: -0.14, ry: 0.12 },
    { radius: 4.3, color: 0xf5a83a, opacity: 0.28, pos: [31, -4, -5], rx: 0.10, ry: -0.15 },
    { radius: 3.2, color: 0xf5a83a, opacity: 0.40, pos: [28, -15, 2], rx: -0.12, ry: -0.11 }
  ];
  var icospheres = [];
  for (var ic = 0; ic < icoSpecs.length; ic++) {
    var spec = icoSpecs[ic];
    var baseIco = new THREE.IcosahedronGeometry(spec.radius, 1);
    var wireGeo = new THREE.WireframeGeometry(baseIco);
    baseIco.dispose();
    var wireMat = new THREE.LineBasicMaterial({
      color: spec.color,
      transparent: true,
      opacity: spec.opacity,
      depthWrite: false
    });
    var wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    wireMesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
    wireMesh.rotation.set(rand(0, Math.PI), rand(0, Math.PI), 0);
    sceneGroup.add(wireMesh);
    icospheres.push({
      mesh: wireMesh,
      rx: spec.rx,
      ry: spec.ry
    });
  }

  // Torus knot point cloud in upper right
  var torusGeo = new THREE.TorusKnotGeometry(5.5, 1.9, 240, 18, 2, 3);
  var torusMat = new THREE.PointsMaterial({
    color: 0xf5a83a,
    size: 0.18,
    transparent: true,
    opacity: 0.45,
    sizeAttenuation: true,
    depthWrite: false
  });
  var torusPoints = new THREE.Points(torusGeo, torusMat);
  torusPoints.position.set(25, 13, -4);
  torusPoints.rotation.set(0.35, -0.45, 0.15);
  sceneGroup.add(torusPoints);

  // Dust points (700 desktop, 300 < 700px)
  var MAX_DUST = 700;
  var MOBILE_DUST = 300;
  var dustPositions = new Float32Array(MAX_DUST * 3);
  for (var d = 0; d < MAX_DUST; d++) {
    var dIdx = d * 3;
    dustPositions[dIdx] = rand(-44, 44);
    dustPositions[dIdx + 1] = rand(-26, 26);
    dustPositions[dIdx + 2] = rand(-16, 14);
  }
  var dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));

  var dustMat = new THREE.PointsMaterial({
    color: 0xffd9a0,
    size: 0.16,
    transparent: true,
    opacity: 0.45,
    sizeAttenuation: true,
    depthWrite: false
  });
  var dustPoints = new THREE.Points(dustGeo, dustMat);
  sceneGroup.add(dustPoints);

  function syncActiveCounts() {
    isMobile = width < 700;
    bounds.x = isMobile ? Math.max(14, Math.min(26, 22 * (width / height))) : 32;
    bounds.z = isMobile ? 8 : 11;

    var activeNodes = isMobile ? MOBILE_NODES : MAX_NODES;
    var activeSmall = Math.max(0, activeNodes - LARGE_COUNT);
    smallNodeGeo.setDrawRange(0, activeSmall);
    dustGeo.setDrawRange(0, isMobile ? MOBILE_DUST : MAX_DUST);
  }

  function updateNodeGeometry(dt) {
    var activeNodes = isMobile ? MOBILE_NODES : MAX_NODES;

    for (var i = 0; i < activeNodes; i++) {
      var n = nodeData[i];
      if (dt > 0) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        n.z += n.vz * dt;
      }

      if (n.x > bounds.x) {
        n.x = bounds.x;
        n.vx = -Math.abs(n.vx);
      } else if (n.x < -bounds.x) {
        n.x = -bounds.x;
        n.vx = Math.abs(n.vx);
      }

      if (n.y > bounds.y) {
        n.y = bounds.y;
        n.vy = -Math.abs(n.vy);
      } else if (n.y < -bounds.y) {
        n.y = -bounds.y;
        n.vy = Math.abs(n.vy);
      }

      if (n.z > bounds.z) {
        n.z = bounds.z;
        n.vz = -Math.abs(n.vz);
      } else if (n.z < -bounds.z) {
        n.z = -bounds.z;
        n.vz = Math.abs(n.vz);
      }

      if (i < LARGE_COUNT) {
        var lOff = i * 3;
        largeNodePositions[lOff] = n.x;
        largeNodePositions[lOff + 1] = n.y;
        largeNodePositions[lOff + 2] = n.z;
      } else {
        var sOff = (i - LARGE_COUNT) * 3;
        smallNodePositions[sOff] = n.x;
        smallNodePositions[sOff + 1] = n.y;
        smallNodePositions[sOff + 2] = n.z;
      }
    }

    largeNodeAttr.needsUpdate = true;
    smallNodeAttr.needsUpdate = true;

    var segCount = 0;
    for (var a = 0; a < activeNodes && segCount < MAX_SEGMENTS; a++) {
      var na = nodeData[a];
      for (var b = a + 1; b < activeNodes && segCount < MAX_SEGMENTS; b++) {
        var nb = nodeData[b];
        var dx = na.x - nb.x;
        var dy = na.y - nb.y;
        var dz = na.z - nb.z;
        if (dx * dx + dy * dy + dz * dz < LINK_DIST_SQ) {
          var pOff = segCount * 6;
          linePositions[pOff] = na.x;
          linePositions[pOff + 1] = na.y;
          linePositions[pOff + 2] = na.z;
          linePositions[pOff + 3] = nb.x;
          linePositions[pOff + 4] = nb.y;
          linePositions[pOff + 5] = nb.z;
          segCount++;
        }
      }
    }

    lineAttr.needsUpdate = true;
    lineGeo.setDrawRange(0, segCount * 2);
  }

  var pointer = { tx: 0, ty: 0 };
  function onPointerMove(e) {
    if (motionQuery.matches) return;
    pointer.tx = ((e.clientX / width) - 0.5) * 2;
    pointer.ty = ((e.clientY / height) - 0.5) * 2;
  }
  function clearPointer() {
    pointer.tx = 0;
    pointer.ty = 0;
  }

  var rafId = 0;
  var running = false;
  var lastTime = 0;

  function renderStaticFrame() {
    updateNodeGeometry(0);
    renderer.render(scene, camera);
  }

  function animate(now) {
    if (!running) return;
    if (!lastTime) lastTime = now;
    var dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    updateNodeGeometry(dt);

    for (var ic = 0; ic < icospheres.length; ic++) {
      icospheres[ic].mesh.rotation.x += icospheres[ic].rx * dt;
      icospheres[ic].mesh.rotation.y += icospheres[ic].ry * dt;
    }

    torusPoints.rotation.x += 0.08 * dt;
    torusPoints.rotation.y += 0.14 * dt;

    dustPoints.rotation.y += 0.015 * dt;
    dustPoints.rotation.x += 0.006 * dt;

    // Ease scene group toward pointer (~0.12 rad Y, ~0.08 rad X)
    var targetRotY = pointer.tx * 0.12;
    var targetRotX = -pointer.ty * 0.08;
    var ease = Math.min(1, dt * 4.5);
    sceneGroup.rotation.y += (targetRotY - sceneGroup.rotation.y) * ease;
    sceneGroup.rotation.x += (targetRotX - sceneGroup.rotation.x) * ease;

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animate);
  }

  function start() {
    if (!isDarkTheme()) return;
    if (motionQuery.matches) {
      stop();
      renderStaticFrame();
      return;
    }
    if (running || document.hidden) return;
    running = true;
    lastTime = 0;
    rafId = window.requestAnimationFrame(animate);
  }

  function stop() {
    running = false;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function onResize() {
    width = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1);
    height = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 1);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    syncActiveCounts();
    if (isDarkTheme() && (!running || motionQuery.matches)) {
      renderStaticFrame();
    }
  }

  function onVisibilityChange() {
    if (document.hidden) {
      stop();
    } else if (isDarkTheme()) {
      start();
    }
  }

  function onMotionChange() {
    if (motionQuery.matches) {
      clearPointer();
      sceneGroup.rotation.set(0, 0, 0);
      stop();
      if (isDarkTheme()) renderStaticFrame();
    } else if (isDarkTheme() && !document.hidden) {
      start();
    }
  }

  function onThemeChange() {
    if (isDarkTheme()) {
      renderStaticFrame();
      if (!motionQuery.matches && !document.hidden) {
        start();
      }
    } else {
      stop();
    }
  }

  var themeObserver = typeof MutationObserver !== 'undefined'
    ? new MutationObserver(onThemeChange)
    : null;
  if (themeObserver) {
    themeObserver.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('mouseleave', clearPointer);
  window.addEventListener('blur', clearPointer);
  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);

  if (motionQuery.addEventListener) {
    motionQuery.addEventListener('change', onMotionChange);
  } else if (motionQuery.addListener) {
    motionQuery.addListener(onMotionChange);
  }

  syncActiveCounts();
  if (isDarkTheme()) {
    renderStaticFrame();
    if (!motionQuery.matches && !document.hidden) {
      start();
    }
  }

  window.addEventListener('pagehide', function () {
    stop();
    if (themeObserver) themeObserver.disconnect();
  });
})();
