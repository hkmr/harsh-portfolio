import { skills } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section className="block" id="skills">
      <SectionHeading>Skills</SectionHeading>
      <div>
        {skills.map((group) => (
          <div key={group.title} className={styles.row} data-tone={group.tone}>
            <b className={styles.label}>
              <i />
              {group.title}
            </b>
            <div className={styles.pills}>
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
