import { GraduationCap, MapPin } from 'lucide-react';
import type { EducationItem } from '../data/resumeData';
import SectionTitle from './SectionTitle';

interface EducationProps {
  education: EducationItem[];
}

export default function Education({ education }: EducationProps) {
  return (
    <section id="education">
      <SectionTitle title="Education" />
      <div className="space-y-4">
        {education.map((edu, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex items-start gap-4 hover:shadow-md transition-shadow"
          >
            <div className="bg-sky-100 text-sky-600 rounded-lg p-3 shrink-0">
              <GraduationCap size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">{edu.degree}</h3>
              <p className="text-sky-600 font-medium text-sm mt-0.5">{edu.institution}</p>
              <p className="flex items-center gap-1 text-slate-500 text-xs mt-1">
                <MapPin size={12} />
                {edu.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
