import { profile } from "@/data/profile";
import SectionHeading from "./SectionHeading";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className="block" id="about">
      <SectionHeading>About</SectionHeading>
      <div className={styles.text}>
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>
  );
}
