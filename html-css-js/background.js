(function () {
  'use strict';

  /* ========================================================================
     Constellation Background Settings
     Edit these values to adjust node count, drift speed, and interactions:
     - minDesktopDots / maxDesktopDots / areaPerDot: sparse 40-60 desktop nodes
     - mobileDotCount: reduced node count below 768px
     - minRadius / maxRadius: node radius in px (1 to 2px = 2 to 4px diameter)
     - minSpeed / maxSpeed: gentle drift speed in px/sec
     - linkDistance: max px distance to connect two dots
     - mouseDistance: max px distance for subtle desktop cursor interaction
     - mousePull: gentle pull toward cursor in px/sec (0 disables pull)
     - breakpoint: width in px below which mobile count & no-mouse apply
     ======================================================================== */
  var CONFIG = {
    minDesktopDots: 40,
    maxDesktopDots: 60,
    areaPerDot: 26000,
    mobileDotCount: 25,
    minRadius: 1,
    maxRadius: 2,
    minSpeed: 8,
    maxSpeed: 16,
    linkDistance: 150,
    mouseDistance: 120,
    mousePull: 14,
    mouseLineOpacity: 0.25,
    defaultLineOpacity: 0.22,
    breakpoint: 768
  };

  var canvas = document.getElementById('bg-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'bg-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);
  }

  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var motionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };
  var lightQuery = window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: light)')
    : { matches: false };

  var width = 0;
  var height = 0;
  var dpr = 1;
  var nodes = [];
  var rafId = 0;
  var running = false;
  var lastTime = 0;

  var pointer = {
    x: 0,
    y: 0,
    active: false
  };

  var dotColor = { r: 245, g: 168, b: 61, a: 0.85 };
  var lineColor = { r: 251, g: 176, b: 64, a: 0.22 };

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function parseCssColor(raw, fallback) {
    if (!raw) return fallback;
    var color = raw.trim();
    if (color.charAt(0) === '#') {
      var hex = color.slice(1);
      if (hex.length === 3) {
        hex =
          hex.charAt(0) + hex.charAt(0) +
          hex.charAt(1) + hex.charAt(1) +
          hex.charAt(2) + hex.charAt(2);
      }
      if (hex.length >= 6) {
        var r = parseInt(hex.slice(0, 2), 16);
        var g = parseInt(hex.slice(2, 4), 16);
        var b = parseInt(hex.slice(4, 6), 16);
        if (!isNaN(r) && !isNaN(g) && !isNaN(b)) {
          return { r: r, g: g, b: b, a: fallback.a };
        }
      }
    }
    var match = color.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+))?\s*\)/i);
    if (match) {
      var alpha = match[4] !== undefined ? parseFloat(match[4]) : fallback.a;
      return {
        r: Math.round(parseFloat(match[1])),
        g: Math.round(parseFloat(match[2])),
        b: Math.round(parseFloat(match[3])),
        a: isNaN(alpha) ? fallback.a : clamp(alpha, 0, 1)
      };
    }
    return fallback;
  }

  function readThemeColors() {
    var root = document.documentElement;
    var attr = root.getAttribute('data-theme');
    var isLight = attr === 'light' || (!attr && lightQuery.matches);
    var styles = getComputedStyle(root);

    var dotFallback = isLight
      ? { r: 194, g: 89, b: 10, a: 0.85 }
      : { r: 245, g: 168, b: 61, a: 0.88 };
    var lineFallback = isLight
      ? { r: 194, g: 89, b: 10, a: CONFIG.defaultLineOpacity }
      : { r: 251, g: 176, b: 64, a: CONFIG.defaultLineOpacity };

    dotColor = parseCssColor(styles.getPropertyValue('--bg-dot'), dotFallback);
    lineColor = parseCssColor(styles.getPropertyValue('--bg-line'), lineFallback);
  }

  function getTargetNodeCount(w, h) {
    if (w < CONFIG.breakpoint) return CONFIG.mobileDotCount;
    var count = Math.round((w * h) / CONFIG.areaPerDot);
    return clamp(count, CONFIG.minDesktopDots, CONFIG.maxDesktopDots);
  }

  function createNode(x, y) {
    var angle = rand(0, Math.PI * 2);
    var speed = rand(CONFIG.minSpeed, CONFIG.maxSpeed);
    return {
      x: x,
      y: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: rand(CONFIG.minRadius, CONFIG.maxRadius),
      tint: rand(0, 1)
    };
  }

  function syncNodes(prevW, prevH) {
    var target = getTargetNodeCount(width, height);

    if (nodes.length === 0 || prevW <= 0 || prevH <= 0) {
      nodes = [];
      for (var i = 0; i < target; i++) {
        nodes.push(createNode(rand(0, width), rand(0, height)));
      }
      return;
    }

    var scaleX = width / prevW;
    var scaleY = height / prevH;
    for (var j = 0; j < nodes.length; j++) {
      nodes[j].x = clamp(nodes[j].x * scaleX, 0, width);
      nodes[j].y = clamp(nodes[j].y * scaleY, 0, height);
    }

    while (nodes.length < target) {
      nodes.push(createNode(rand(0, width), rand(0, height)));
    }

    if (nodes.length > target) {
      nodes.length = target;
    }
  }

  function updateNodes(dt) {
    var allowMouse = width >= CONFIG.breakpoint && pointer.active && !motionQuery.matches;
    var mouseDistSq = CONFIG.mouseDistance * CONFIG.mouseDistance;

    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx * dt;
      n.y += n.vy * dt;

      if (allowMouse) {
        var dx = pointer.x - n.x;
        var dy = pointer.y - n.y;
        var d2 = dx * dx + dy * dy;
        if (d2 > 16 && d2 < mouseDistSq) {
          var dist = Math.sqrt(d2);
          var pull = (1 - dist / CONFIG.mouseDistance) * CONFIG.mousePull * dt;
          n.x += (dx / dist) * pull;
          n.y += (dy / dist) * pull;
        }
      }

      var margin = n.radius + 4;
      if (n.x < -margin) n.x = width + margin;
      else if (n.x > width + margin) n.x = -margin;

      if (n.y < -margin) n.y = height + margin;
      else if (n.y > height + margin) n.y = -margin;
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    var maxDist = CONFIG.linkDistance;
    var maxDistSq = maxDist * maxDist;
    var linePrefix = 'rgba(' + lineColor.r + ',' + lineColor.g + ',' + lineColor.b + ',';
    var baseLineAlpha = lineColor.a;

    ctx.lineWidth = 1;

    // Constellation links between nearby nodes
    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      for (var j = i + 1; j < nodes.length; j++) {
        var b = nodes[j];
        var dx = a.x - b.x;
        var dy = a.y - b.y;
        var d2 = dx * dx + dy * dy;
        if (d2 > maxDistSq) continue;
        var dist = Math.sqrt(d2);
        var alpha = baseLineAlpha * (1 - dist / maxDist);
        if (alpha <= 0.004) continue;
        ctx.strokeStyle = linePrefix + alpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    // Subtle cursor connections on desktop (>= 768px)
    if (width >= CONFIG.breakpoint && pointer.active && !motionQuery.matches) {
      var mDist = CONFIG.mouseDistance;
      var mDistSq = mDist * mDist;
      for (var m = 0; m < nodes.length; m++) {
        var node = nodes[m];
        var mdx = pointer.x - node.x;
        var mdy = pointer.y - node.y;
        var md2 = mdx * mdx + mdy * mdy;
        if (md2 > mDistSq) continue;
        var md = Math.sqrt(md2);
        var mAlpha = CONFIG.mouseLineOpacity * (1 - md / mDist);
        if (mAlpha <= 0.004) continue;
        ctx.strokeStyle = linePrefix + mAlpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }
    }

    // Constellation dots (varying 2-4px sizes)
    var r = dotColor.r;
    var g = dotColor.g;
    var b = dotColor.b;
    var baseAlpha = dotColor.a;

    for (var k = 0; k < nodes.length; k++) {
      var pt = nodes[k];
      var alpha = clamp(baseAlpha * (0.78 + pt.tint * 0.22), 0, 1);
      ctx.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + alpha.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function resize() {
    var prevW = width;
    var prevH = height;
    width = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1);
    height = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 1);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (width < CONFIG.breakpoint) {
      pointer.active = false;
    }

    syncNodes(prevW, prevH);
    drawFrame();
  }

  function step(now) {
    if (!running) return;
    if (!lastTime) lastTime = now;
    var dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    updateNodes(dt);
    drawFrame();
    rafId = window.requestAnimationFrame(step);
  }

  function start() {
    if (running) return;
    if (motionQuery.matches || document.documentElement.hasAttribute('data-intro')) {
      drawFrame();
      return;
    }
    running = true;
    lastTime = 0;
    rafId = window.requestAnimationFrame(step);
  }

  function stop() {
    running = false;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function onMouseMove(e) {
    if (width < CONFIG.breakpoint || motionQuery.matches) return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }

  function clearPointer() {
    pointer.active = false;
  }

  function onVisibilityChange() {
    if (document.hidden) {
      stop();
    } else if (!motionQuery.matches && !document.documentElement.hasAttribute('data-intro')) {
      start();
    }
  }

  function onMotionChange() {
    if (motionQuery.matches) {
      clearPointer();
      stop();
      drawFrame();
    } else if (!document.hidden && !document.documentElement.hasAttribute('data-intro')) {
      start();
    }
  }

  function onThemeChange() {
    readThemeColors();
    drawFrame();
  }

  var themeObserver = typeof MutationObserver !== 'undefined'
    ? new MutationObserver(onThemeChange)
    : null;
  if (themeObserver) {
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  }

  window.addEventListener('mousemove', onMouseMove, { passive: true });
  document.addEventListener('mouseleave', clearPointer);
  window.addEventListener('blur', clearPointer);
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);

  if (motionQuery.addEventListener) {
    motionQuery.addEventListener('change', onMotionChange);
  } else if (motionQuery.addListener) {
    motionQuery.addListener(onMotionChange);
  }

  if (lightQuery.addEventListener) {
    lightQuery.addEventListener('change', onThemeChange);
  } else if (lightQuery.addListener) {
    lightQuery.addListener(onThemeChange);
  }

  readThemeColors();
  resize();

  if (document.documentElement.hasAttribute('data-intro')) {
    window.addEventListener('intro:done', start, { once: true });
  } else if (!document.hidden) {
    start();
  }

  window.addEventListener('pagehide', function () {
    stop();
    window.removeEventListener('intro:done', start);
    if (themeObserver) themeObserver.disconnect();
  });
})();
