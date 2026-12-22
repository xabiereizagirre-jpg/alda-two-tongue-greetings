import { createFileRoute } from '@tanstack/react-router';
import { Site } from '@/components/alda/Site';
export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): { lang?: string } => search['lang'] === 'eu' ? { lang: 'eu' } : {},
  head: () => ({ meta: [{"title": "alda2U | Asesoramiento Estratégico y Diseño de Servicios"}, {"name": "description", "content": "Diseñamos servicios y acompañamos la transformación de organizaciones con una metodología centrada en las personas."}, {"property": "og:title", "content": "alda2U | Asesoramiento Estratégico y Diseño de Servicios"}, {"property": "og:description", "content": "Diseñamos servicios y acompañamos la transformación de organizaciones con una metodología centrada en las personas."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  component: () => <Site page="inicio" />,
});
