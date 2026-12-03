import { profile } from "@/data/profile";
import DownloadResumeButton from "./DownloadResumeButton";
import styles from "./Contact.module.css";

export default function Contact() {
  const { linkedin, github } = profile.social;

  return (
    <section className={styles.contact} id="contact">
      <div className={`wrap ${styles.inner}`}>
        <h2 className={styles.title}>Let’s talk</h2>
        <p>
          I’m open to {profile.openTo.join(" and ").toLowerCase()} roles. The quickest way to reach me is email.
        </p>
        <div className={styles.links}>
          <a className="btn primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <DownloadResumeButton variant="outline" />
          {linkedin && (
            <a className="btn" href={linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
          {github && (
            <a className="btn" href={github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
