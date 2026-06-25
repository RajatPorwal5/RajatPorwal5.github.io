interface SectionHeadingProps {
  label: string;
  title: string;
  command?: string;
}

export function SectionHeading({ label, title, command }: SectionHeadingProps) {
  return (
    <div className="animate-fade-up">
      <div className="mb-3 flex items-center gap-3">
        <span className="section-label">{label}</span>
        <span className="h-px flex-1 max-w-16 bg-gradient-to-r from-accent/50 to-transparent" />
      </div>
      {command && (
        <p className="mb-2 font-mono text-[11px] text-text-muted/70">
          <span className="text-success">$</span> {command}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-text md:text-4xl">
        {title}
      </h2>
    </div>
  );
}
