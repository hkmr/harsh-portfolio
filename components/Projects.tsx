import { projects } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section className="block" id="projects">
      <SectionHeading>Projects</SectionHeading>
      <div className={styles.grid}>
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  );
}
