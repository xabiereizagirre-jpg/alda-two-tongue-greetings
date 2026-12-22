import { createServerFn } from '@tanstack/react-start';
import { notifyOwner } from '@lovable.dev/email-js';
import { contactSchema } from './contact-schema';

export const submitContact = createServerFn({ method: 'POST' })
  .inputValidator(contactSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from('contact_submissions').insert({
      id, name: data.name, organization: data.organization, email: data.email, message: data.message,
    });
    if (error) return { ok: false };
    if (!data.trap) {
      const result = await notifyOwner({
        subject: 'Nuevo mensaje de contacto · alda2U',
        text: `Nombre: ${data.name}\nOrganización: ${data.organization}\nCorreo: ${data.email}\n\n${data.message}`,
        replyTo: data.email,
      }, { apiKey: process.env['LOVABLE_API_KEY'], idempotencyKey: `contact-${id}` });
      console.log('owner notification', JSON.stringify(result));
    }
    return { ok: true };
  });
