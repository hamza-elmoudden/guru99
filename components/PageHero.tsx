import { sectionLabel, sectionSubCenter } from "@/lib/ui";

type Props = { label?: string; title: string; sub?: string };

/** Inner-page header: navy canvas with two soft indigo/violet glows and a gradient hairline seam. */
export function PageHero({ label, title, sub }: Props) {
  return (
    <header className="surface-dark relative isolate overflow-hidden bg-bg px-6 pt-24 pb-20 text-center md:px-8 max-[480px]:px-4 max-[480px]:pt-16 max-[480px]:pb-14">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="glow-violet absolute -top-[60%] -right-[10%] h-[140%] w-[min(800px,100%)]" />
        <div className="glow-indigo absolute -bottom-[70%] -left-[10%] h-[140%] w-[min(800px,100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-line-strong" />
      </div>
      {label && <span className={sectionLabel}>{label}</span>}
      <h1 className="mx-auto mb-5 max-w-[820px] text-[clamp(2.2rem,5vw,3.75rem)] leading-[1.05] font-extrabold tracking-[-0.04em] text-balance text-gradient-heading">
        {title}
      </h1>
      {sub && <p className={sectionSubCenter}>{sub}</p>}
    </header>
  );
}
