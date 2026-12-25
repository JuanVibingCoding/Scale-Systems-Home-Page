import type { Metadata } from 'next';
import { connection } from 'next/server';
import Crm from '@/components/crm/Crm';
import './crm.css';

// Herramienta interna: fuera del menú, del mapa del sitio y de los buscadores.
export const metadata: Metadata = { title: { default: 'CRM', template: '%s | CRM' }, description: null, openGraph: null, twitter: null, robots: { index: false, follow: false } };

export default async function CrmLayout({ children }: { children: React.ReactNode }) {
  await connection(); // la hora tiene que ser la de quien entra, no la de cuando se publicó
  return <Crm ahora={Date.now()}>{children}</Crm>;
}
