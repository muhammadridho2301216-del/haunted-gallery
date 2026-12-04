type Props = {
  index?: string;
  eyebrow: string;
  title: string;
  sub?: string;
};

export default function SectionHeading({ index, eyebrow, title, sub }: Props) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-pumpkin">
        {index && <span className="mr-2 text-faint">{index} —</span>}
        {eyebrow}
      </p>
      <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-ghost sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-sm leading-relaxed text-sub sm:text-base">{sub}</p>}
    </div>
  );
}
