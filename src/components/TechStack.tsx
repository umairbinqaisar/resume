import type { TechCategory } from '../data/resumeData';
import SectionTitle from './SectionTitle';

interface TechStackProps {
  techStack: TechCategory[];
}

const categoryColors: Record<string, string> = {
  Backend: 'bg-sky-50 border-sky-200 text-sky-700',
  'Gateway & Proxy': 'bg-violet-50 border-violet-200 text-violet-700',
  'Cloud & DevOps': 'bg-orange-50 border-orange-200 text-orange-700',
  'Messaging & Caching': 'bg-red-50 border-red-200 text-red-700',
  Observability: 'bg-green-50 border-green-200 text-green-700',
  Databases: 'bg-blue-50 border-blue-200 text-blue-700',
  'Cloud Platforms': 'bg-cyan-50 border-cyan-200 text-cyan-700',
  Testing: 'bg-yellow-50 border-yellow-200 text-yellow-700',
  Frontend: 'bg-pink-50 border-pink-200 text-pink-700',
};

const defaultColor = 'bg-slate-50 border-slate-200 text-slate-700';

export default function TechStack({ techStack }: TechStackProps) {
  return (
    <section id="tech-stack">
      <SectionTitle title="Tech Stack" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map((cat) => (
          <div key={cat.category} className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
              {cat.category}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className={`text-xs font-medium px-2.5 py-1 rounded-full border ${categoryColors[cat.category] ?? defaultColor}`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
