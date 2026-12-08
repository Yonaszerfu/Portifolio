import { useEffect, useRef } from 'react';

/* ========================================================================
   Connected Dots Background Settings
   Edit these values to tune the look and calm orbital motion:
   - dotCount: target dots on standard desktop screens (>= 700px wide)
   - mobileDotCount: target dots on phones (< 700px wide)
   - areaPerDot / minDots / maxDots: scales dot count up on large monitors
   - dotSize: circle radius in pixels
   - dotOpacity: dot fill opacity (0 to 1)
   - driftRadius: how far (in px) each dot drifts around its fixed home
     (lower = tighter/less drift; higher = wider wander, ~25-45px by default)
   - speed: orbital speed multiplier (0.4 = ~12-25s per loop; lower = slower, 1 = faster)
   - linkDistance: max px distance to connect two dots on desktop
   - mobileLinkDistance: max px distance to connect two dots on phones
   - lineOpacity: maximum line opacity when dots are close (fades to 0 at max distance)
   ======================================================================== */
interface DotsConfig {
  dotCount: number;
  mobileDotCount: number;
  areaPerDot: number;
  minDots: number;
  maxDots: number;
  dotSize: number;
  dotOpacity: number;
  driftRadius: number;
  speed: number;
  linkDistance: number;
  mobileLinkDistance: number;
  lineOpacity: number;
  breakpoint: number;
}

const CONFIG: DotsConfig = {
  dotCount: 75,
  mobileDotCount: 40,
  areaPerDot: 22000,
  minDots: 35,
  maxDots: 110,
  dotSize: 2,
  dotOpacity: 0.7,
  driftRadius: 35,
  speed: 0.4,
  linkDistance: 130,
  mobileLinkDistance: 100,
  lineOpacity: 0.28,
  breakpoint: 700,
};

interface Dot {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  radiusX: number;
  radiusY: number;
  speedX: number;
  speedY: number;
  phaseX: number;
  phaseY: number;
}

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

interface DotsProps {
  theme?: string;
  active?: boolean;
}

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function parseColor(raw: string): RgbColor | null {
  if (!raw) return null;
  const color = raw.trim();
  if (color.startsWith('#')) {
    let hex = color.slice(1);
    if (hex.length === 3) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    if (hex.length >= 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
        return { r, g, b };
      }
    }
  }
  const match = color.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  if (match) {
    return {
      r: Math.round(parseFloat(match[1])),
      g: Math.round(parseFloat(match[2])),
      b: Math.round(parseFloat(match[3])),
    };
  }
  return null;
}

function getTargetDotCount(w: number, h: number): number {
  if (w < CONFIG.breakpoint) return CONFIG.mobileDotCount;
  const areaCount = Math.round((w * h) / CONFIG.areaPerDot);
  const desired = Math.max(CONFIG.dotCount, areaCount);
  return clamp(desired, CONFIG.minDots, CONFIG.maxDots);
}

function createDot(homeX: number, homeY: number): Dot {
  const baseRadius = Math.max(0, CONFIG.driftRadius);
  const radiusX = baseRadius * rand(0.714, 1.286);
  const radiusY = baseRadius * rand(0.714, 1.286);
  const basePeriod = rand(4.8, 10.0);
  const speedFactor = Math.max(0, CONFIG.speed);
  const omega = ((Math.PI * 2) / basePeriod) * speedFactor;
  const dirX = Math.random() < 0.5 ? 1 : -1;
  const dirY = Math.random() < 0.5 ? 1 : -1;

  return {
    homeX,
    homeY,
    x: homeX,
    y: homeY,
    radiusX,
    radiusY,
    speedX: omega * rand(0.88, 1.12) * dirX,
    speedY: omega * rand(0.88, 1.12) * dirY,
    phaseX: rand(0, Math.PI * 2),
    phaseY: rand(0, Math.PI * 2),
  };
}

function generateStratifiedHomes(count: number, w: number, h: number): Array<{ x: number; y: number }> {
  const cols = Math.max(1, Math.round(Math.sqrt((count * w) / Math.max(1, h))));
  const rows = Math.max(1, Math.ceil(count / cols));
  const cells: Array<{ col: number; row: number }> = [];

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      cells.push({ col: c, row: r });
    }
  }

  // Fisher-Yates shuffle so any leftover cells don't leave an empty row
  for (let i = cells.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = cells[i];
    cells[i] = cells[j];
    cells[j] = tmp;
  }

  const pad = CONFIG.dotSize;
  const homes: Array<{ x: number; y: number }> = [];
  for (let k = 0; k < count; k += 1) {
    const cell = cells[k];
    const hx = ((cell.col + rand(0.15, 0.85)) / cols) * w;
    const hy = ((cell.row + rand(0.15, 0.85)) / rows) * h;
    homes.push({
      x: clamp(hx, pad, Math.max(pad, w - pad)),
      y: clamp(hy, pad, Math.max(pad, h - pad)),
    });
  }
  return homes;
}

function pickLeastCrowdedHome(existing: Dot[], w: number, h: number): { x: number; y: number } {
  const pad = CONFIG.dotSize;
  let bestX = rand(pad, Math.max(pad, w - pad));
  let bestY = rand(pad, Math.max(pad, h - pad));
  let bestDistSq = -1;
  const candidates = 16;

  for (let c = 0; c < candidates; c += 1) {
    const cx = rand(pad, Math.max(pad, w - pad));
    const cy = rand(pad, Math.max(pad, h - pad));
    let minDistSq = Infinity;
    for (let i = 0; i < existing.length; i += 1) {
      const dx = cx - existing[i].homeX;
      const dy = cy - existing[i].homeY;
      const d2 = dx * dx + dy * dy;
      if (d2 < minDistSq) minDistSq = d2;
    }
    if (minDistSq > bestDistSq) {
      bestDistSq = minDistSq;
      bestX = cx;
      bestY = cy;
    }
  }

  return { x: bestX, y: bestY };
}

export default function Dots({ theme, active = true }: DotsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef<boolean>(active);
  const controlsRef = useRef<{
    readThemeColor: () => void;
    drawFrame: () => void;
    start: () => void;
    stop: () => void;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lightQuery = window.matchMedia('(prefers-color-scheme: light)');

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: Dot[] = [];
    let rafId = 0;
    let running = false;
    let lastTime = 0;
    let elapsed = 0;
    let accentRgb: RgbColor = { r: 248, g: 178, b: 74 };
    let isLightTheme = false;

    const readThemeColor = () => {
      const root = document.documentElement;
      const attr = root.getAttribute('data-theme');
      isLightTheme = attr === 'light' || (!attr && lightQuery.matches);
      const accent = getComputedStyle(root).getPropertyValue('--accent');
      const parsed = parseColor(accent);
      if (parsed) {
        accentRgb = parsed;
      } else {
        accentRgb = isLightTheme ? { r: 217, g: 130, b: 24 } : { r: 248, g: 178, b: 74 };
      }
    };

    const syncDots = (prevW: number, prevH: number) => {
      const target = getTargetDotCount(width, height);
      const pad = CONFIG.dotSize;

      if (dots.length === 0 || prevW <= 0 || prevH <= 0) {
        dots = generateStratifiedHomes(target, width, height).map((home) => createDot(home.x, home.y));
        return;
      }

      const scaleX = width / prevW;
      const scaleY = height / prevH;
      for (let i = 0; i < dots.length; i += 1) {
        dots[i].homeX = clamp(dots[i].homeX * scaleX, pad, Math.max(pad, width - pad));
        dots[i].homeY = clamp(dots[i].homeY * scaleY, pad, Math.max(pad, height - pad));
      }

      while (dots.length < target) {
        const spot = pickLeastCrowdedHome(dots, width, height);
        dots.push(createDot(spot.x, spot.y));
      }

      if (dots.length > target) {
        dots.length = target;
      }
    };

    const updatePositions = (timeSec: number) => {
      const pad = CONFIG.dotSize;
      const maxX = Math.max(pad, width - pad);
      const maxY = Math.max(pad, height - pad);

      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        const nx = d.homeX + Math.cos(timeSec * d.speedX + d.phaseX) * d.radiusX;
        const ny = d.homeY + Math.sin(timeSec * d.speedY + d.phaseY) * d.radiusY;
        d.x = clamp(nx, pad, maxX);
        d.y = clamp(ny, pad, maxY);
      }
    };

    const drawLink = (
      a: Dot,
      b: Dot,
      maxDistSq: number,
      maxDist: number,
      baseAlpha: number,
      colorPrefix: string,
    ) => {
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const distSq = dx * dx + dy * dy;
      if (distSq > maxDistSq) return;
      const dist = Math.sqrt(distSq);
      const alpha = baseAlpha * (1 - dist / maxDist);
      if (alpha <= 0.004) return;
      ctx.strokeStyle = `${colorPrefix}${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const { r, g, b } = accentRgb;
      const colorPrefix = `rgba(${r},${g},${b},`;
      const lineScale = isLightTheme ? 1.15 : 1;
      const maxDist = width < CONFIG.breakpoint ? CONFIG.mobileLinkDistance : CONFIG.linkDistance;
      const maxDistSq = maxDist * maxDist;
      const lineBaseAlpha = clamp(CONFIG.lineOpacity * lineScale, 0, 1);

      ctx.lineWidth = 1;

      if (dots.length > 80) {
        const cellSize = maxDist;
        const grid = new Map<string, number[]>();
        for (let i = 0; i < dots.length; i += 1) {
          const dot = dots[i];
          const gx = Math.floor(dot.x / cellSize);
          const gy = Math.floor(dot.y / cellSize);
          const key = `${gx},${gy}`;
          const bucket = grid.get(key);
          if (bucket) {
            bucket.push(i);
          } else {
            grid.set(key, [i]);
          }
        }

        for (let idx = 0; idx < dots.length; idx += 1) {
          const d1 = dots[idx];
          const cx = Math.floor(d1.x / cellSize);
          const cy = Math.floor(d1.y / cellSize);
          for (let ox = -1; ox <= 1; ox += 1) {
            for (let oy = -1; oy <= 1; oy += 1) {
              const bucket = grid.get(`${cx + ox},${cy + oy}`);
              if (!bucket) continue;
              for (let k = 0; k < bucket.length; k += 1) {
                const peerIdx = bucket[k];
                if (peerIdx <= idx) continue;
                drawLink(d1, dots[peerIdx], maxDistSq, maxDist, lineBaseAlpha, colorPrefix);
              }
            }
          }
        }
      } else {
        for (let m = 0; m < dots.length; m += 1) {
          for (let n = m + 1; n < dots.length; n += 1) {
            drawLink(dots[m], dots[n], maxDistSq, maxDist, lineBaseAlpha, colorPrefix);
          }
        }
      }

      const dotAlpha = clamp(CONFIG.dotOpacity * (isLightTheme ? 1.05 : 1), 0, 1);
      ctx.fillStyle = `${colorPrefix}${dotAlpha.toFixed(3)})`;
      for (let p = 0; p < dots.length; p += 1) {
        const pt = dots[p];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, CONFIG.dotSize, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const prevW = width;
      const prevH = height;
      width = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1);
      height = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      syncDots(prevW, prevH);
      updatePositions(elapsed);
      drawFrame();
    };

    const step = (now: number) => {
      if (!running) return;
      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      updatePositions(elapsed);
      drawFrame();
      rafId = window.requestAnimationFrame(step);
    };

    const start = () => {
      if (running) return;
      if (motionQuery.matches || !activeRef.current) {
        updatePositions(elapsed);
        drawFrame();
        return;
      }
      running = true;
      lastTime = 0;
      rafId = window.requestAnimationFrame(step);
    };

    const stop = () => {
      running = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else if (!motionQuery.matches && activeRef.current) {
        start();
      }
    };

    const onMotionChange = () => {
      if (motionQuery.matches) {
        stop();
        updatePositions(elapsed);
        drawFrame();
      } else if (!document.hidden && activeRef.current) {
        start();
      }
    };

    const onThemeChange = () => {
      readThemeColor();
      drawFrame();
    };

    controlsRef.current = { readThemeColor, drawFrame, start, stop };

    const themeObserver = new MutationObserver(onThemeChange);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', onMotionChange);
    lightQuery.addEventListener('change', onThemeChange);

    readThemeColor();
    resize();

    if (!document.hidden && activeRef.current) {
      start();
    }

    return () => {
      stop();
      controlsRef.current = null;
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
      lightQuery.removeEventListener('change', onThemeChange);
    };
  }, []);

  useEffect(() => {
    activeRef.current = active;
    const controls = controlsRef.current;
    if (!controls) return;
    if (active && !document.hidden) {
      controls.start();
    } else {
      controls.stop();
      controls.drawFrame();
    }
  }, [active]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.readThemeColor();
    controls.drawFrame();
  }, [theme]);

  return <canvas ref={canvasRef} id="dots-canvas" className="dots-canvas" aria-hidden="true" />;
}
