import { createFileRoute } from '@tanstack/react-router';
import { Site } from '@/components/alda/Site';
export const Route = createFileRoute('/aviso-legal')({
  validateSearch: (search: Record<string, unknown>): { lang?: string } => search['lang'] === 'eu' ? { lang: 'eu' } : {},
  head: () => ({ meta: [{"title": "Aviso Legal | alda2U"}, {"name": "description", "content": "Información legal y condiciones de uso del sitio web de ALDA2U TECHNOLOGY AND SERVICES, S.L."}, {"property": "og:title", "content": "Aviso Legal | alda2U"}, {"property": "og:description", "content": "Información legal y condiciones de uso del sitio web de ALDA2U TECHNOLOGY AND SERVICES, S.L."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  component: () => <Site page="aviso-legal" />,
});
