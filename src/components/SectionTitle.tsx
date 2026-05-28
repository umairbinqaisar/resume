interface SectionTitleProps {
  title: string;
}

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <h2 className="text-2xl font-bold text-slate-800 whitespace-nowrap">{title}</h2>
      <div className="h-px bg-slate-200 flex-1" />
    </div>
  );
}
