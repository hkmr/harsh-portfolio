import type { Project } from "@/data/profile";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`${styles.card} ${project.wide ? styles.wide : ""}`}
      data-tone={project.tone}
    >
      <div className={styles.banner}>
        <div className={styles.metric}>{project.metric}</div>
        <small>{project.metricLabel}</small>
      </div>
      <div className={styles.body}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className={styles.tags}>{project.tags.join(", ")}</div>
        {project.link && (
          <a href={project.link.href} target="_blank" rel="noopener noreferrer">
            {project.link.label}
          </a>
        )}
      </div>
    </article>
  );
}
