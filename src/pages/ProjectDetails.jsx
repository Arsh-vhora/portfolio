import React, { useEffect, useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();

  const slugify = (str) =>
    str?.toLowerCase()?.replace(/[^a-z0-9]+/g, '-')?.replace(/(^-|-$)+/g, '') || '';

  const fallbackItems = useMemo(
    () => [
      {
        title: 'E-Commerce Platform',
        category: 'Web Application',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80',
        description:
          'Modern storefront with cart, checkout, and admin dashboard. Built for speed and conversion.',
        timeline: 'Q1–Q2 2025',
        role: 'Design, Frontend, Integrations',
        tech: ['React', 'Tailwind', 'Stripe', 'GSAP'],
        link: '#',
      },
      {
        title: 'Brand Identity',
        category: 'Design System',
        video:
          'https://nysqpplgplawtciouzwz.supabase.co/storage/v1/object/public/landing-page/profile_demo/profile_demo_website.webm',
        description:
          'Scalable tokens, typography, and components to keep your product consistent across platforms.',
        timeline: '6 Weeks',
        role: 'Design System, Guidelines',
        tech: ['Figma', 'Tokens', 'Docs'],
        link: '#',
      },
      {
        title: 'Analytics Dashboard',
        category: 'Data Visualization',
        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1600&q=80',
        description:
          'Real-time KPIs, drill-down charts, and sharable reports for data-driven teams.',
        timeline: '8 Weeks',
        role: 'Frontend, Charts',
        tech: ['React', 'D3', 'Tailwind'],
        link: '#',
      },
    ],
    []
  );

  const project = useMemo(() => {
    if (state?.project) return state.project;
    // fallback: try to match by slug of title
    return fallbackItems.find((p) => slugify(p.title) === id);
  }, [state, id, fallbackItems]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-lg">Project not found.</p>
        <button onClick={() => navigate(-1)} className="px-4 py-2 rounded-full bg-black text-white">Go Back</button>
      </div>
    );
  }

  return (
    <section className="px-4 md:px-0 flex justify-center md:mt-22">
      <div className="w-full md:w-[85%] pt-6 md:pt-10 pb-16">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6 md:mb-8">
          <div>
            <p className="text-sm text-neutral-500">{project.category}</p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">{project.title}</h1>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="hidden md:inline-flex items-center justify-center h-10 w-10 rounded-full border hover:bg-neutral-50"
            aria-label="Go back"
            title="Back"
          >
            <ArrowLeft size={18} />
          </button>
        </div>

        {/* Hero media */}
        <div className="w-full h-[300px] aspect-[3:2] rounded-2xl overflow-hidden bg-neutral-100 shadow-md mb-8 md:mb-12">
          {project.image ? (
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
          ) : project.video ? (
            <video className="w-full h-full object-cover" src={project.video} autoPlay loop muted playsInline />
          ) : null}
        </div>

        {/* Overview chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.timeline && (
            <span className="px-3 py-1 rounded-full text-xs bg-neutral-100 text-neutral-700">{project.timeline}</span>
          )}
          {project.role && (
            <span className="px-3 py-1 rounded-full text-xs bg-neutral-100 text-neutral-700">{project.role}</span>
          )}
          {project.tech && project.tech.map((t, i) => (
            <span key={i} className="px-3 py-1 rounded-full text-xs bg-blue-50 text-blue-700">{t}</span>
          ))}
        </div>

        {/* Content grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          <div className="md:col-span-2">
            <h2 className="text-xl md:text-2xl font-semibold mb-3">Overview</h2>
            <p className="text-neutral-700 leading-relaxed mb-6">
              {project.description}
            </p>

            <h3 className="text-lg font-semibold mb-2">Objectives</h3>
            <ul className="list-disc pl-5 text-neutral-700 space-y-2 mb-6">
              <li>Improve conversion rate with a streamlined checkout flow.</li>
              <li>Deliver fast page loads and high Lighthouse scores.</li>
              <li>Provide a maintainable design system and component library.</li>
            </ul>

            <h3 className="text-lg font-semibold mb-2">Results</h3>
            <ul className="list-disc pl-5 text-neutral-700 space-y-2">
              <li>+28% uplift in add-to-cart and +17% in completed checkouts.</li>
              <li>TTI under 2s on mid-tier devices; 95+ Lighthouse performance.</li>
              <li>Reusable UI kit reduced build time for new pages by ~35%.</li>
            </ul>
          </div>

          <aside className="md:col-span-1">
            <div className="rounded-2xl border p-5 space-y-4 sticky md:top-28">
              <div>
                <p className="text-sm text-neutral-500">Timeline</p>
                <p className="font-medium">{project.timeline || '—'}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-500">Role</p>
                <p className="font-medium">{project.role || '—'}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-500">Tech</p>
                <div className="flex flex-wrap gap-2">
                  {(project.tech || []).map((t, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-full text-xs bg-neutral-100">{t}</span>
                  ))}
                </div>
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex justify-center w-full px-4 py-2 rounded-full bg-black text-white text-sm font-semibold hover:bg-neutral-800"
                >
                  Visit Project
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
