import type { ExperienceItem } from "@/data/profile";
import styles from "./Experience.module.css";

export default function TimelineItem({ item }: { item: ExperienceItem }) {
  return (
    <div className={styles.job} data-tone={item.tone}>
      <span className={styles.date}>{item.period}</span>
      <h3 className={styles.title}>
        {item.role}, <span>{item.company}</span>
      </h3>
      <ul>
        {item.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}
