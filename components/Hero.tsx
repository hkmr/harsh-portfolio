import { profile } from "@/data/profile";
import DownloadResumeButton from "./DownloadResumeButton";
import ProfilePanel from "./ProfilePanel";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <div className={styles.bg}>
      <div className={`wrap ${styles.hero}`}>
        <div>
          <div className={styles.avail}>
            <i />
            Open to {profile.openTo.join(" and ").toLowerCase()} roles
          </div>
          <h1 className={styles.title}>{profile.headline}</h1>
          <p className={styles.lead}>{profile.intro}</p>
          <div className={styles.actions}>
            <DownloadResumeButton />
            <a className="btn" href="#projects">
              See my work
            </a>
          </div>
        </div>
        <ProfilePanel />
      </div>
    </div>
  );
}
