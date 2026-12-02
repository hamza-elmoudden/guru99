import Link from "next/link";
import { BrandIcon } from "./BrandIcon";

const styles = {
  nav: { link: "", icon: "size-8 rounded-lg", text: "text-[1.1rem]" },
  footer: { link: "mb-5", icon: "size-8 rounded-lg", text: "text-[1.1rem]" },
};

export function Logo({ variant = "nav", href }: { variant?: "nav" | "footer"; href: string }) {
  const s = styles[variant];
  return (
    <Link href={href} className={`flex shrink-0 items-center gap-2.5 ${s.link}`} aria-label="IPTV Pro">
      <span className={`flex overflow-hidden shadow-logo ${s.icon}`} aria-hidden>
        <BrandIcon className="size-full" />
      </span>
      <span className={`font-semibold tracking-[-0.02em] text-heading ${s.text}`}>
        IPTV<span className="text-gradient-accent">Pro</span>
      </span>
    </Link>
  );
}
