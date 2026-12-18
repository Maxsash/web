import { projects, type Project } from "@/content/projects";
import Kicker from "./Kicker";
import ProjectFeature from "./ProjectFeature";
import ProjectRow from "./ProjectRow";
import styles from "./Work.module.css";

const [lead] = projects;
const others = (kind: Project["kind"]) =>
  projects.filter((project) => project !== lead && project.kind === kind);
const numberOf = (project: Project) => projects.indexOf(project) + 1;

export default function Work() {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <h2 className={styles.title} id="work-heading">
        Selected work
      </h2>
      <ProjectFeature project={lead} number={1} lead />
      <div className={styles.grid}>
        {others("client").map((project) => (
          <ProjectFeature key={project.slug} project={project} number={numberOf(project)} />
        ))}
      </div>
      <Kicker className={styles.group}>Personal projects</Kicker>
      <div className={styles.rows}>
        {others("personal").map((project) => (
          <ProjectRow key={project.slug} project={project} number={numberOf(project)} />
        ))}
      </div>
    </section>
  );
}
