import { createFileRoute } from '@tanstack/react-router';
import { Site } from '@/components/alda/Site';
export const Route = createFileRoute('/proyectos')({
  validateSearch: (search: Record<string, unknown>): { lang?: string } => search['lang'] === 'eu' ? { lang: 'eu' } : {},
  head: () => ({ meta: [{"title": "Proyectos y Casos de Éxito | alda2U"}, {"name": "description", "content": "Descubre nuestros proyectos de interoperabilidad sociosanitaria, productos digitales, innovación social y entornos convivenciales."}, {"property": "og:title", "content": "Proyectos y Casos de Éxito | alda2U"}, {"property": "og:description", "content": "Descubre nuestros proyectos de interoperabilidad sociosanitaria, productos digitales, innovación social y entornos convivenciales."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  component: () => <Site page="proyectos" />,
});
