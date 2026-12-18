import Compass from "@/components/Compass";
import NotebookLink from "@/components/NotebookLink";
import { latestNotes, noteMeta } from "@/content/posts";
import section from "./Section.module.css";
import styles from "./NotebookSection.module.css";

const SHOWN = 3;

export default function NotebookSection() {
  return (
    <section id="notebook" className={styles.publication} aria-labelledby="notebook-title">
      <header className={styles.heading} data-arrive>
        <h2 id="notebook-title" className={section.title}>
          From the Notebook
        </h2>
        <NotebookLink className={styles.link} href="/blog">
          All notes ↗
        </NotebookLink>
      </header>
      <div className={styles.body}>
        <Compass />
        <ul className={styles.entries} aria-label="From the notebook">
          {latestNotes(SHOWN).map((note) => (
            <li key={note.slug}>
              <NotebookLink href={`/blog/${note.slug}`}>
                <span>{note.topic}</span>
                <strong>{note.title}</strong>
                <span>{noteMeta(note.kind, note.minutes)}</span>
              </NotebookLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
