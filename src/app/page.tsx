import type { Metadata } from 'next';
import Pal from '@/components/Pal';
import Portada from '@/components/inicio/Portada';
import Servicios from '@/components/inicio/Servicios';
import RedesOPagina from '@/components/inicio/RedesOPagina';
import Automatizacion from '@/components/inicio/Automatizacion';
import Chatbots from '@/components/inicio/Chatbots';
import HablaConScale from '@/components/inicio/HablaConScale';
import Noche from '@/components/inicio/Noche';
import Trabajo from '@/components/inicio/Trabajo';
import Proceso from '@/components/inicio/Proceso';
import Precios from '@/components/inicio/Precios';
import { Preguntas } from '@/components/piezas';
import { PREGUNTAS_INICIO } from '@/content/servicios';
import { jsonLd, whatsapp } from '@/lib/sitio';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const PREGUNTAS_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PREGUNTAS_INICIO.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(PREGUNTAS_LD)} />
      <Portada />
      <Servicios />
      <RedesOPagina />
      <Automatizacion />
      <Chatbots />
      <HablaConScale />
      <Noche />
      <Trabajo />
      <Proceso />
      <Precios />
      <section className="sec tono-b" id="preguntas">
        <div className="w pregs" data-ver>
          <div>
            <h2><Pal>Antes de que preguntes</Pal></h2>
            <p className="ap t2" style={{ marginTop: 18 }}>Si falta la tuya, <a href={whatsapp('Hola, tengo una pregunta.')}>escríbenos por WhatsApp</a>.</p>
          </div>
          <Preguntas lista={PREGUNTAS_INICIO} />
        </div>
      </section>
    </>
  );
}
