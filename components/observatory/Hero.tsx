import OceanPlate from "@/components/atlas/OceanPlate";
import Mark from "@/components/Mark";
import NotebookLink from "@/components/NotebookLink";
import PageLink from "@/components/PageLink";
import { WaveSoundControl } from "@/components/sound/SoundControls";
import { site } from "@/content/site";
import { sentenceCase } from "@/lib/format";
import type { SeaEdition } from "@/lib/sea/types";
import OceanScene from "./OceanScene";
import styles from "./Observatory.module.css";

export default function Hero({ edition }: { edition: SeaEdition }) {
  return (
    <section
      className={styles.story}
      data-observatory
      aria-label="Maxsash Studio and the sea behind it"
    >
      <div className={styles.stage} data-gull-sky data-bar-tint>
        <div className={styles.fallback} aria-hidden="true">
          <OceanPlate edition={edition} />
        </div>
        <span className={styles.barTop} aria-hidden="true" />
        <span className={styles.barBottom} aria-hidden="true" />
        <div className={styles.shade} />
        <div className={styles.paperVeil} />
        <header className={styles.nav}>
          <PageLink href="/" className={styles.brand}>
            <Mark />
            <span>Maxsash Studio</span>
          </PageLink>
          <nav aria-label="Studio">
            {site.nav.map((item) =>
              item.href.startsWith("#") ? (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ) : (
                <NotebookLink key={item.href} href={item.href}>
                  {item.label}
                </NotebookLink>
              ),
            )}
          </nav>
          <div className={styles.sceneControls}>
            <WaveSoundControl gull />
          </div>
        </header>
        <OceanScene key={edition.seed} edition={edition} />
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Open to freelance work</p>
          <h1>
            <span>{sentenceCase(site.offer)},</span> <span>{site.promise}.</span>
          </h1>
          <p className={styles.pitch}>
            I’m Yash. I build tools for small businesses and help researchers bring prototypes
            online.
            <span> I specialise in backend and real-time systems.</span>
          </p>
          <div className={styles.actions} data-hero-actions>
            <a href="#contact">Contact Yash</a>
            <a href={`#${site.afterHero.id}`}>View {site.afterHero.label} ↓</a>
          </div>
        </div>
        <PageLink
          className={styles.sceneMeta}
          href={`/sea?seed=${edition.seed}&version=${edition.version}`}
          data-press="rope"
        >
          <span>
            Sea. Ship. <em>Math.</em>
          </span>
          Make your own sea <span aria-hidden="true">→</span>
        </PageLink>
        <div className={styles.end}>
          <h2>Six waves, one sea.</h2>
          <p>The same maths draws the water and moves the boat.</p>
        </div>
        <div className={styles.chapterRail}>
          <a href={`#${site.afterHero.id}`}>
            <span aria-hidden="true">↓</span> View {site.afterHero.label}
          </a>
        </div>
      </div>
    </section>
  );
}
