import Image from "next/image";
import { MarqueeTrack } from "@/components/MarqueeTrack";
import { altText } from "@/lib/i18n";
import { getI18n } from "@/lib/locale";
import { surfaces, type Surface } from "@/lib/ui";

// Logos in public/channel/ (lowercase, hyphenated filenames).
const CHANNELS: { file: string; name: string }[] = [
  { file: "yle.jpeg", name: "Yle" },
  { file: "tvn.jpeg", name: "TVN" },
  { file: "sky-sports.jpeg", name: "Sky Sports" },
  { file: "dazn.jpeg", name: "DAZN" },
  { file: "bein-sports.jpeg", name: "beIN Sports" },
  { file: "espn.jpeg", name: "ESPN" },
  { file: "netflix.jpeg", name: "Netflix" },
  { file: "hbo-max.jpeg", name: "HBO Max" },
  { file: "disney-plus.jpeg", name: "Disney+" },
  { file: "prime-video.jpeg", name: "Prime Video" },
  { file: "paramount-plus.jpeg", name: "Paramount+" },
  { file: "live-tv.jpeg", name: "Live TV" },
];

export async function ChannelsSlider({ surface = "warm" }: { surface?: Surface }) {
  const { ui } = await getI18n();
  return (
    <div id="brands" aria-label={ui.channelsLabel} className={`${surfaces[surface]} relative z-10 border-y border-line py-10`}>
      <p className="mb-7 text-center text-[0.8rem] font-semibold tracking-[0.04em] text-subheading">{ui.channelsLabel}</p>
      <div className="relative overflow-hidden mask-[linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        {/* Each logo is rendered once; MarqueeTrack adds the hidden copy for the loop in the browser. */}
        <MarqueeTrack className="flex w-max gap-10 hover:[animation-play-state:paused] data-ready:animate-scroll-ltr motion-reduce:animate-none!">
          {CHANNELS.map((c) => (
            <div className="group flex shrink-0 flex-col items-center gap-2.5 px-2" key={c.file}>
              <div className="relative size-14 overflow-hidden rounded-xl border border-line bg-panel opacity-70 shadow-card grayscale transition duration-200 group-hover:scale-105 group-hover:border-line-bold group-hover:opacity-100 group-hover:grayscale-0">
                <Image
                  src={`/channel/${encodeURIComponent(c.file)}`}
                  alt={altText(ui.alt.channel, c.name)}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <span className="text-[0.72rem] font-medium text-subtle transition-colors duration-300 group-hover:text-heading">{c.name}</span>
            </div>
          ))}
        </MarqueeTrack>
      </div>
    </div>
  );
}
