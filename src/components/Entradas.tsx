'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { medir } from '@/lib/medir';

/** Activa las entradas al hacer scroll y mide los clics de contacto en toda la web. */
export default function Entradas() {
  const ruta = usePathname();

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return;
    document.documentElement.classList.add('mv');
    const io = new IntersectionObserver(
      (lista) => lista.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.setAttribute('data-en', '');
        io.unobserve(e.target);
      }),
      // Los bloques más altos que la pantalla nunca llegarían a un porcentaje alto.
      { threshold: [0, 0.08], rootMargin: '0px 0px -12% 0px' },
    );
    document.querySelectorAll('[data-ver]:not([data-en])').forEach((x) => io.observe(x));
    return () => io.disconnect();
  }, [ruta]);

  useEffect(() => {
    let vuelta: ReturnType<typeof setTimeout>;
    const clic = (e: MouseEvent) => {
      const enlace = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]');
      const href = enlace?.getAttribute('href') ?? '';
      // Desplazamiento suave solo dentro de la misma página: si fuera global, "atrás" también se movería despacio.
      if (enlace?.hash && enlace.pathname === location.pathname && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const raiz = document.documentElement;
        raiz.style.scrollBehavior = 'smooth';
        clearTimeout(vuelta);
        vuelta = setTimeout(() => { raiz.style.scrollBehavior = ''; }, 1500);
      }
      if (href.startsWith('https://wa.me/')) medir('contact', { method: 'whatsapp' });
      else if (href.startsWith('mailto:')) medir('contact', { method: 'correo' });
      else if (href.startsWith('tel:')) medir('contact', { method: 'telefono' });
    };
    document.addEventListener('click', clic, true);
    return () => { document.removeEventListener('click', clic, true); clearTimeout(vuelta); };
  }, []);

  return null;
}
