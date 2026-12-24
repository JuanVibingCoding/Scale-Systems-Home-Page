-- ─── 0002_contacto_sin_correo.sql ─────────────────────────────────
-- El formulario nuevo pide "WhatsApp o correo". Con esto también se guardan
-- las personas que dejan solo su WhatsApp. No cambia ningún registro existente.

ALTER TABLE public.leads ALTER COLUMN email DROP NOT NULL;

ALTER TABLE public.leads
  ADD CONSTRAINT leads_correo_o_telefono CHECK (email IS NOT NULL OR phone IS NOT NULL);
