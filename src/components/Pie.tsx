import Link from 'next/link';
import { Logo } from './Cabecera';
import { NOSOTROS_VISIBLE } from '@/content/nosotros';
import { CIUDAD, CORREO, REDES, SERVICIOS, TELEFONO, whatsapp } from '@/lib/sitio';

export default function Pie() {
  return (
    <footer className="sec tono-a pie-sitio">
      <div className="w">
        <div className="cols">
          <div>
            <Logo />
            <p className="t2" style={{ marginTop: 18, maxWidth: '24em' }}>Scale Systems es una agencia de Valencia, Venezuela. Hacemos páginas web, automatización y chatbots con IA.</p>
          </div>
          <nav aria-label="Servicios">
            <h2>Servicios</h2>
            <ul>{SERVICIOS.map((s) => <li key={s.id}><Link href={`/servicio/${s.id}`}>{s.nombre}</Link></li>)}</ul>
          </nav>
          <nav aria-label="El sitio">
            <h2>Conócenos</h2>
            <ul>
              {NOSOTROS_VISIBLE && <li><Link href="/nosotros">Nosotros</Link></li>}
              <li><Link href="/#trabajo">Trabajo</Link></li>
              <li><Link href="/#precios">Precios</Link></li>
              <li><Link href="/blog">Blog</Link></li>
            </ul>
          </nav>
          <address className="dir" style={{ fontStyle: 'normal' }}>
            <h2>Habla con nosotros</h2>
            <a href={whatsapp()}>WhatsApp {TELEFONO}</a><br />
            <a href={`mailto:${CORREO}`}>{CORREO}</a>
            <p className="t2" style={{ marginTop: 6 }}>{CIUDAD}</p>
            {REDES.map((r) => <span key={r.url}><a href={r.url} rel="me noopener" target="_blank">{r.nombre}</a> </span>)}
          </address>
        </div>
        <p className="t2" style={{ marginTop: 44, fontSize: 15 }}>© {new Date().getFullYear()} Scale Systems</p>
      </div>
    </footer>
  );
}
