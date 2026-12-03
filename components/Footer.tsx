import { profile } from "@/data/profile";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        © {new Date().getFullYear()} {profile.name}
      </div>
    </footer>
  );
}
