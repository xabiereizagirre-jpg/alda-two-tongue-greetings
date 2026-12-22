import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/contact-schema';
const valid = { name: 'Ane', email: 'ane@example.com', message: 'Quiero consultar un proyecto.' };
describe('Campos obligatorios del formulario original', () => {
  it.each(['name', 'email', 'message'])('requiere %s', (key) => {
    expect(contactSchema.safeParse({ ...valid, [key]: '' }).success).toBe(false);
  });
  it('acepta un mensaje sin organización', () => {
    expect(contactSchema.parse(valid).organization).toBe('');
  });
  it('rechaza un correo inválido', () => {
    expect(contactSchema.safeParse({ ...valid, email: 'no-es-correo' }).success).toBe(false);
  });
});
