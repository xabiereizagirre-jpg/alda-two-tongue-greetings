import { createFileRoute } from '@tanstack/react-router';
import { Site } from '@/components/alda/Site';
export const Route = createFileRoute('/nosotros')({
  validateSearch: (search: Record<string, unknown>): { lang?: string } => search['lang'] === 'eu' ? { lang: 'eu' } : {},
  head: () => ({ meta: [{"title": "Sobre nosotros | alda2U"}, {"name": "description", "content": "Conoce al equipo de alda2U, nuestra experiencia y nuestro recorrido en asesoramiento estratégico y diseño de servicios."}, {"property": "og:title", "content": "Sobre nosotros | alda2U"}, {"property": "og:description", "content": "Conoce al equipo de alda2U, nuestra experiencia y nuestro recorrido en asesoramiento estratégico y diseño de servicios."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}, {"property": "og:image", "content": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85"}, {"name": "twitter:image", "content": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85"}] }),
  component: () => <Site page="nosotros" />,
});
