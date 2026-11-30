import Reveal from "../Reveal";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  id,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="font-mono text-[13px] text-muted">
        <span className="text-accent">{index}</span> / {eyebrow}
      </p>
      <h2 id={id} className="mt-3 text-[32px] font-semibold leading-[1.1] tracking-[-0.03em] text-text sm:text-[40px]">
        {title}
      </h2>
      {description && <p className="mt-4 text-[16px] leading-[26px] text-text-2">{description}</p>}
    </Reveal>
  );
}
