import SectionTitle from './SectionTitle';

interface SummaryProps {
  summary: string;
}

export default function Summary({ summary }: SummaryProps) {
  return (
    <section id="summary">
      <SectionTitle title="Professional Summary" />
      <p className="text-slate-600 leading-relaxed text-base">{summary}</p>
    </section>
  );
}
