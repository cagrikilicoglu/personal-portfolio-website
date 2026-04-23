export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl space-y-4">
      {eyebrow ? <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500">{eyebrow}</p> : null}
      <h2 className="text-3xl font-medium tracking-tight text-neutral-950 md:text-5xl">{title}</h2>
      {description ? <p className="text-base leading-relaxed text-neutral-500">{description}</p> : null}
    </div>
  );
}
