import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import type { ResumeData } from '../data/resumeData';

interface HeaderProps {
  data: Pick<ResumeData, 'name' | 'title' | 'location' | 'phone' | 'email' | 'linkedin'>;
}

export default function Header({ data }: HeaderProps) {
  return (
    <header className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-14">
        {/* Name & Title */}
        <div className="mb-6">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-2">{data.name}</h1>
          <p className="text-xl text-sky-400 font-medium">{data.title}</p>
        </div>

        {/* Divider */}
        <div className="w-16 h-1 bg-sky-500 rounded mb-8" />

        {/* Contact Links */}
        <div className="flex flex-wrap gap-4 text-slate-300 text-sm">
          <ContactItem icon={<MapPin size={15} />} label={data.location} />
          <a href={`tel:${data.phone}`} className="flex items-center gap-1.5 hover:text-sky-400 transition-colors">
            <Phone size={15} />
            <span>{data.phone}</span>
          </a>
          <a href={`mailto:${data.email}`} className="flex items-center gap-1.5 hover:text-sky-400 transition-colors">
            <Mail size={15} />
            <span>{data.email}</span>
          </a>
          <a
            href={data.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
          >
          <ExternalLink size={15} />
            <span>LinkedIn</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </header>
  );
}

function ContactItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      {icon}
      <span>{label}</span>
    </span>
  );
}
