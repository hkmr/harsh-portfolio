import { experience } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import TimelineItem from "./TimelineItem";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section className="block" id="experience">
      <SectionHeading>Experience</SectionHeading>
      <div className={styles.timeline}>
        {experience.map((item) => (
          <TimelineItem key={`${item.company}-${item.period}`} item={item} />
        ))}
      </div>
    </section>
  );
}
