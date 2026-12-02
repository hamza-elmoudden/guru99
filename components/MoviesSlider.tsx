import { MoviesTrack } from "@/components/MoviesTrack";
import { altText } from "@/lib/i18n";
import { getI18n } from "@/lib/locale";
import { sectionHeadCenter, sectionLabel, sectionSubCenter, sectionTitle } from "@/lib/ui";

// Posters in public/movies/ (lowercase, hyphenated filenames).
const MOVIES: { file: string; title: string }[] = [
  { file: "the-unknown-soldier.jpeg", title: "The Unknown Soldier" },
  { file: "sisu.jpeg", title: "Sisu" },
  { file: "bordertown.jpeg", title: "Bordertown" },
  { file: "rare-exports.jpeg", title: "Rare Exports" },
  { file: "room.jpeg", title: "Room" },
  { file: "game-of-thrones.webp", title: "Game of Thrones" },
  { file: "boze-cialo.webp", title: "Boże Ciało" },
  { file: "peaky-blinders.webp", title: "Peaky Blinders" },
  { file: "the-hobbit.webp", title: "The Hobbit" },
  { file: "vikings.webp", title: "Vikings" },
  { file: "aquaman.webp", title: "Aquaman" },
  { file: "titanic.webp", title: "Titanic" },
  { file: "lucifer.webp", title: "Lucifer" },
  { file: "troy.webp", title: "Troy" },
  { file: "uncharted.webp", title: "Uncharted" },
  { file: "jumanji.webp", title: "Jumanji" },
];

export async function MoviesSlider() {
  const { ui } = await getI18n();

  return (
    <section id="movies" className="surface-dark-alt relative isolate overflow-x-clip bg-bg bg-section-dark py-24 max-[480px]:py-16" aria-labelledby="movies-title">
      <div className={`${sectionHeadCenter} px-6 md:px-8`}>
        <span className={sectionLabel}>{ui.movies.label}</span>
        <h2 id="movies-title" className={sectionTitle}>
          {ui.movies.title}
        </h2>
        <p className={sectionSubCenter}>{ui.movies.sub}</p>
      </div>

      <MoviesTrack movies={MOVIES.map((m) => ({ ...m, alt: altText(ui.alt.movie, m.title) }))} />
    </section>
  );
}
