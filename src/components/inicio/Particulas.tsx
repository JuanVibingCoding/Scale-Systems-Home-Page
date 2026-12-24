'use client';

import { useEffect, useRef } from 'react';
import { sinMovimiento } from '@/lib/use-escena';

const OSCURO = ['#03fa6e', '#03fa6e', '#03fa6e', '#e2f56e', '#8fb0ff', '#8fb0ff'];
const CLARO = ['#0b7a52', '#0b7a52', '#04c257', '#8aa31c', '#2f49f5', '#2f49f5'];

interface Punto { a: number; r: number; z: number; k: number; g: number; v: number; f: number; dx: number; dy: number }

/** Los signos </> del logo flotando alrededor del título. `onda` guarda el instante del último envío. */
export default function Particulas({ onda }: { onda: React.RefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const x = c?.getContext('2d');
    const seccion = c?.parentElement;
    if (!c || !x || !seccion) return;

    const quieto = sinMovimiento();
    const M = { x: -999, y: -999 };
    let W = 0, H = 0, P: Punto[] = [], visible = true, raf = 0;

    const mide = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = c.offsetWidth; H = c.offsetHeight;
      c.width = W * d; c.height = H * d;
      x.setTransform(d, 0, 0, d, 0, 0);
      let s = 7;
      const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
      P = Array.from({ length: W < 700 ? 60 : 170 }, (_, i) => ({ a: R() * 6.283, r: 0.34 + Math.sqrt(R()) * 0.62, z: 5 + R() * 6, k: i % 6, g: i % 3, v: 0.012 + R() * 0.02, f: R() * 6, dx: 0, dy: 0 }));
    };

    const cuadro = (t: number) => {
      const claro = document.documentElement.dataset.tema === 'claro';
      const C = claro ? CLARO : OSCURO;
      const cx = W / 2, cy = Math.min(H * 0.4, 340), on = onda.current ? (t - onda.current) / 1000 : 9;
      x.clearRect(0, 0, W, H);
      x.lineWidth = 2.6;
      x.lineCap = x.lineJoin = 'round';
      for (const p of P) {
        const a = p.a + t * 0.001 * p.v;
        const bx = cx + Math.cos(a) * p.r * Math.max(W * 0.72, 420);
        const by = cy + Math.sin(a) * p.r * Math.max(H * 0.62, 420) + Math.sin(t * 0.0006 + p.f) * 7;
        const rx = bx - cx, ry = by - cy, rd = Math.hypot(rx, ry) || 1;
        let ex = 0, ey = 0;
        const mx = bx - M.x, my = by - M.y, md = Math.hypot(mx, my) || 1;
        if (md < 150) { const q = (1 - md / 150) * 46; ex += (mx / md) * q; ey += (my / md) * q; }
        if (on >= 0 && on < 1.6) { const q = Math.exp(-(((rd - on * 760) / 90) ** 2)) * 30 * (1 - on / 1.6); ex += (rx / rd) * q; ey += (ry / rd) * q; }
        p.dx += (ex - p.dx) * 0.12;
        p.dy += (ey - p.dy) * 0.12;
        // Se desvanecen cerca del texto y bajo la cabecera para no estorbar la lectura.
        const e = Math.hypot(rx / (W * 0.43), ry / 270);
        const al = Math.max(0, Math.min(1, (e - 0.86) * 3.4)) * Math.max(0, Math.min(1, (by - 74) / 26));
        if (!al) continue;
        const z = p.z;
        x.save();
        x.globalAlpha = al * (claro ? 0.7 : 0.85);
        x.translate(bx + p.dx, by + p.dy);
        x.rotate(Math.atan2(ry, rx) * 0.5);
        x.strokeStyle = C[p.k];
        x.beginPath();
        if (p.g === 0) { x.moveTo(-z * 0.35, z); x.lineTo(z * 0.35, -z); }
        else { const s = p.g === 1 ? 1 : -1; x.moveTo(z * 0.5 * s, -z * 0.7); x.lineTo(-z * 0.5 * s, 0); x.lineTo(z * 0.5 * s, z * 0.7); }
        x.stroke();
        x.restore();
      }
      if (!quieto && visible) raf = requestAnimationFrame(cuadro);
    };
    const pinta = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(cuadro); };

    mide();
    pinta();
    const ro = new ResizeObserver(() => { mide(); pinta(); });
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) pinta(); });
    io.observe(c);
    const mo = new MutationObserver(pinta);
    mo.observe(document.documentElement, { attributeFilter: ['data-tema'] });
    const mueve = (e: PointerEvent) => { const r = c.getBoundingClientRect(); M.x = e.clientX - r.left; M.y = e.clientY - r.top; };
    const sale = () => { M.x = M.y = -999; };
    seccion.addEventListener('pointermove', mueve);
    seccion.addEventListener('pointerleave', sale);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); mo.disconnect();
      seccion.removeEventListener('pointermove', mueve);
      seccion.removeEventListener('pointerleave', sale);
    };
  }, [onda]);

  return <canvas ref={ref} aria-hidden="true" />;
}
