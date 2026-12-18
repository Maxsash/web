import type { Project } from "@/content/projects";
import { formatIndex } from "@/lib/format";
import Kicker from "./Kicker";
import CaseStudyLink from "./CaseStudyLink";
import ProjectPlate from "./ProjectPlate";
import section from "./Section.module.css";
import styles from "./Work.module.css";

type Props = { project: Project; number: number; lead?: boolean };

export default function ProjectFeature({ project, number, lead = false }: Props) {
  const label = formatIndex(number);
  return (
    <article className={lead ? styles.feature : styles.entry} aria-label={project.title}>
      <div className={styles.description}>
        <Kicker>{`${label} / ${project.kicker}`}</Kicker>
        <h3>{project.title}</h3>
        <p className={section.proof}>{project.proof}</p>
        <p className={styles.summary}>{project.summary}</p>
        <CaseStudyLink project={project} />
      </div>
      <ProjectPlate id={project.slug} visual={project.visuals[0]} label={label} />
    </article>
  );
}
