import { aboutFacts } from "@/content/about";
import { profiles, site } from "@/content/site";
import Kicker from "./Kicker";
import Portrait from "./portrait/Portrait";
import section from "./Section.module.css";
import styles from "./About.module.css";

export default function About() {
  const [first, last] = site.owner.split(" ");
  return (
    <section id="about" className={styles.section} aria-labelledby="about-heading">
      <header>
        <Kicker>About</Kicker>
        <h2 id="about-heading" className={styles.name}>
          {first} <br />
          {last}.
        </h2>
        <p className={section.lede}>
          When you contact Maxsash, you talk to the person who writes the code. I’ve spent more than
          five years building backend and real-time systems. I’ll work with you from the first
          sketch through launch and hand over the code and accounts.
        </p>
        <dl className={section.facts}>
          {aboutFacts.map(({ term, detail }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
        <ul className={styles.profiles} aria-label="Profiles">
          {profiles.map((profile) => (
            <li key={profile.label}>
              <a className={section.link} href={profile.href}>
                {`${profile.label} ↗`}
              </a>
            </li>
          ))}
        </ul>
      </header>
      <figure className={styles.portrait}>
        <Portrait
          src={site.portrait}
          size={720}
          sizes="(max-width: 48rem) 60vw, 22vw"
          alt={`Portrait of ${site.owner}`}
          legend={{ top: `${site.owner} · ${site.title}`, bottom: site.home }}
        />
        <figcaption className={section.caption}>
          The drawing underneath: a photograph, engraved in the waves of Home water, the
          studio&apos;s own sea.
        </figcaption>
      </figure>
    </section>
  );
}
