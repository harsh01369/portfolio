import DotField, { type Shape } from "./dot-field";

/** The heading every inner page opens with, in the home page's type. */
export default function PageHeader({
  label,
  title,
  description,
  shape = "sphere",
}: {
  label?: string;
  title: string;
  description?: string;
  shape?: Shape;
}) {
  return (
    <header className="relative mb-14 border-b border-white/10 pb-12 md:pb-16">
      <DotField shape={shape} className="absolute -top-10 right-0 hidden h-72 w-72 md:block" />
      <div className="relative">
        {label && <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal-300/90">{label}</p>}
        <h1 className="mt-4 max-w-3xl text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-white md:text-7xl">{title}</h1>
        {description && <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{description}</p>}
      </div>
    </header>
  );
}
