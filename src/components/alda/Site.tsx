import { memo, useEffect, useRef } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { submitContact } from '@/lib/contact.functions';
import { contactSchema } from '@/lib/contact-schema';
import originalHtml from './content.html?raw';
import runtime from './runtime.js?raw';

export type SitePage = 'inicio' | 'proyectos' | 'nosotros' | 'aviso-legal';
const paths = { inicio: '/', proyectos: '/proyectos', nosotros: '/nosotros', 'aviso-legal': '/aviso-legal' } as const;
const StaticContent = memo(function StaticContent({ page, html }: { page: SitePage; html: string }) {
  return <div id="alda-site" data-page={page} dangerouslySetInnerHTML={{ __html: html }} />;
});
export function Site({ page }: { page: SitePage }) {
  const navigate = useNavigate();
  const send = useServerFn(submitContact);
  const mutation = useMutation({ mutationFn: send });
  const save = useRef(mutation.mutateAsync);
  save.current = mutation.mutateAsync;
  const html = originalHtml.replace(/id="page-([a-z-]+)" class="page-view(?: hidden)?"/g,
    (_, key: string) => `id="page-${key}" class="page-view${key === page ? '' : ' hidden'}"`);

  useEffect(() => {
    const root = document.getElementById('alda-site');
    if (!root) return;
    document.body.classList.add('antialiased');
    const navigateHandler = (event: Event) => {
      const detail = (event as CustomEvent<{ page: SitePage; section?: string; lang: string }>).detail;
      const path = paths[detail.page];
      if (path) void navigate({ to: path, search: detail.lang === 'eu' ? { lang: 'eu' } : {}, hash: detail.section || '' });
    };
    document.addEventListener('alda-navigate', navigateHandler);
    const form = root.querySelector<HTMLFormElement>('#contact-form');
    const feedback = root.querySelector<HTMLDivElement>('#form-feedback');
    let busy = false;
    const handler = async (event: Event) => {
      event.preventDefault();
      if (busy || !form || !feedback) return;
      const read = (id: string) => root.querySelector<HTMLInputElement | HTMLTextAreaElement>(`#${id}`)?.value || '';
      const input = contactSchema.safeParse({ name: read('name'), organization: read('org'), email: read('email'), message: read('message'), trap: read('trap') });
      const eu = document.documentElement.lang === 'eu';
      if (!input.success) {
        feedback.textContent = eu ? 'Bete beharrezko eremuak eta egiaztatu posta elektronikoa.' : 'Completa los campos obligatorios y revisa el correo electrónico.';
        feedback.classList.remove('hidden');
        return;
      }
      busy = true;
      const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (button) button.disabled = true;
      feedback.classList.add('hidden');
      try {
        const result = await save.current({ data: input.data });
        if (!result.ok) throw new Error('save failed');
        form.reset();
        feedback.textContent = eu ? 'Eskerrik asko! Zure mezua alda2U taldearentzat gorde da.' : '¡Gracias por escribirnos! Tu mensaje se ha guardado correctamente para el equipo de alda2U.';
      } catch {
        feedback.textContent = eu ? 'Ezin izan dugu mezua gorde. Saiatu berriro edo idatzi info@alda2u.com helbidera.' : 'No hemos podido guardar tu mensaje. Inténtalo de nuevo o escribe a info@alda2u.com.';
      } finally {
        busy = false;
        if (button) button.disabled = false;
        feedback.classList.remove('hidden');
      }
    };
    form?.addEventListener('submit', handler);
    const script = document.createElement('script');
    script.textContent = runtime;
    root.appendChild(script);
    root.dataset['ready'] = 'true';
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    return () => {
      document.dispatchEvent(new Event('alda-dispose'));
      document.removeEventListener('alda-navigate', navigateHandler);
      form?.removeEventListener('submit', handler);
      script.remove();
    };
  }, [page, navigate]);

  return <StaticContent key={page} page={page} html={html} />;
}
