import { MapPin, Calendar, ChevronRight } from 'lucide-react';
import type { ExperienceItem } from '../data/resumeData';
import SectionTitle from './SectionTitle';

interface ExperienceProps {
  experience: ExperienceItem[];
}

export default function Experience({ experience }: ExperienceProps) {
  return (
    <section id="experience">
      <SectionTitle title="Professional Experience" />
      <div className="space-y-8">
        {experience.map((job, index) => (
          <ExperienceCard key={index} job={job} isLatest={index === 0} />
        ))}
      </div>
    </section>
  );
}

function ExperienceCard({ job, isLatest }: { job: ExperienceItem; isLatest: boolean }) {
  return (
    <div className={`bg-white rounded-xl border shadow-sm overflow-hidden hover:shadow-md transition-shadow ${isLatest ? 'border-sky-200' : 'border-slate-100'}`}>
      {/* Card Header */}
      <div className={`px-6 py-5 ${isLatest ? 'bg-gradient-to-r from-sky-50 to-white' : ''}`}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold text-slate-800">{job.company}</h3>
              {isLatest && (
                <span className="text-xs bg-sky-500 text-white font-semibold px-2 py-0.5 rounded-full">Current</span>
              )}
            </div>
            <p className="text-sky-600 font-semibold text-sm">{job.role}</p>
          </div>
          <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-500 shrink-0">
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              {job.period}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {job.location}
            </span>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="px-6 pb-5">
        <ul className="space-y-2 mt-1">
          {job.highlights.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600 leading-relaxed">
              <ChevronRight size={14} className="mt-0.5 text-sky-400 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Environment Tags */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-2">Environment</p>
          <div className="flex flex-wrap gap-1.5">
            {job.environment.map((tech) => (
              <span
                key={tech}
                className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
