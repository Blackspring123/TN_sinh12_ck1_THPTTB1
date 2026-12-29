// Lightweight Canvas fireworks burst engine that respects prefers-reduced-motion.

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
  drag: number;
  shape: 'circle' | 'spark' | 'confetti';
  rotation: number;
  vRot: number;
}

const PALETTE = [
  '#0D9488', // teal
  '#10B981', // emerald
  '#F59E0B', // amber gold
  '#F43F5E', // coral rose
  '#0EA5E9', // sky blue
  '#FACC15', // bright gold
  '#FB923C', // warm orange
  '#2DD4BF', // aqua
];

let canvasEl: HTMLCanvasElement | null = null;
let particles: Particle[] = [];
let rafId: number | null = null;

function ensureCanvas(): HTMLCanvasElement | null {
  if (typeof window === 'undefined') return null;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }
  if (!canvasEl) {
    canvasEl = document.createElement('canvas');
    canvasEl.setAttribute('aria-hidden', 'true');
    canvasEl.style.position = 'fixed';
    canvasEl.style.inset = '0';
    canvasEl.style.width = '100vw';
    canvasEl.style.height = '100vh';
    canvasEl.style.pointerEvents = 'none';
    canvasEl.style.zIndex = '9999';
    document.body.appendChild(canvasEl);
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvasEl.width !== Math.floor(w * dpr) || canvasEl.height !== Math.floor(h * dpr)) {
    canvasEl.width = Math.floor(w * dpr);
    canvasEl.height = Math.floor(h * dpr);
    const ctx = canvasEl.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }
  return canvasEl;
}

function spawnBurst(cx: number, cy: number, count: number, power = 1) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
    const speed = (2.4 + Math.random() * 5.8) * power;
    const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
    const r = Math.random();
    const shape: Particle['shape'] = r < 0.45 ? 'circle' : r < 0.8 ? 'spark' : 'confetti';

    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.4 * power,
      radius: shape === 'confetti' ? 4 + Math.random() * 3 : 2 + Math.random() * 2.4,
      color,
      alpha: 1,
      decay: 0.011 + Math.random() * 0.012,
      gravity: 0.11 + Math.random() * 0.04,
      drag: 0.968,
      shape,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.22,
    });
  }
}

function tick() {
  if (!canvasEl) {
    rafId = null;
    return;
  }
  const ctx = canvasEl.getContext('2d');
  if (!ctx) {
    rafId = null;
    return;
  }
  const w = window.innerWidth;
  const h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);

  const next: Particle[] = [];
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.vx *= p.drag;
    p.vy *= p.drag;
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.alpha -= p.decay;
    p.rotation += p.vRot;

    if (p.alpha <= 0.02 || p.y > h + 40) continue;
    next.push(p);

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.strokeStyle = p.color;

    if (p.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.shape === 'spark') {
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * 2.2, p.y - p.vy * 2.2);
      ctx.stroke();
    } else {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillRect(-p.radius, -p.radius * 0.55, p.radius * 2, p.radius * 1.1);
    }

    ctx.restore();
  }

  particles = next;
  if (particles.length > 0) {
    rafId = requestAnimationFrame(tick);
  } else {
    ctx.clearRect(0, 0, w, h);
    rafId = null;
  }
}

function startLoop() {
  if (rafId === null) {
    rafId = requestAnimationFrame(tick);
  }
}

/** Triggers a celebratory firework burst (bigger on streaks or completion). */
export function launchFireworks(intensity: 'normal' | 'streak' | 'grand' = 'normal'): void {
  const canvas = ensureCanvas();
  if (!canvas) return;

  const w = window.innerWidth;
  const h = window.innerHeight;

  if (intensity === 'normal') {
    spawnBurst(w * (0.28 + Math.random() * 0.14), h * (0.26 + Math.random() * 0.14), 34, 0.95);
    spawnBurst(w * (0.58 + Math.random() * 0.14), h * (0.22 + Math.random() * 0.16), 34, 0.95);
    startLoop();
  } else if (intensity === 'streak') {
    spawnBurst(w * 0.25, h * 0.3, 44, 1.05);
    spawnBurst(w * 0.5, h * 0.22, 54, 1.15);
    spawnBurst(w * 0.75, h * 0.3, 44, 1.05);
    startLoop();
  } else {
    // Grand multi-wave celebration
    const waves = [
      { delay: 0, x: 0.22, y: 0.28, count: 48, power: 1.15 },
      { delay: 140, x: 0.78, y: 0.26, count: 48, power: 1.15 },
      { delay: 290, x: 0.5, y: 0.2, count: 68, power: 1.28 },
      { delay: 520, x: 0.34, y: 0.34, count: 42, power: 1.05 },
      { delay: 680, x: 0.66, y: 0.32, count: 42, power: 1.05 },
    ];
    waves.forEach((wave) => {
      setTimeout(() => {
        const c = ensureCanvas();
        if (!c) return;
        spawnBurst(window.innerWidth * wave.x, window.innerHeight * wave.y, wave.count, wave.power);
        startLoop();
      }, wave.delay);
    });
  }
}
