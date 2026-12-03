import { education } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import styles from "./Education.module.css";

export default function Education() {
  return (
    <section className="block" id="education">
      <SectionHeading>Education</SectionHeading>
      {education.map((e) => (
        <div key={e.degree} className={styles.card}>
          <div className={styles.icon} aria-hidden="true">
            🎓
          </div>
          <div>
            <h3>{e.degree}</h3>
            <p>
              {e.school}, {e.period}
            </p>
            <p>Coursework: {e.coursework}</p>
            <span className={styles.score}>{e.score}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
