import Link from "next/link";
import { navLinks, profile } from "@/data/profile";
import DownloadResumeButton from "./DownloadResumeButton";
import ThemeToggle from "./ThemeToggle";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.bar}`}>
        <Link className={styles.logo} href="#top">
          {profile.name}
        </Link>
        <nav className={styles.nav} aria-label="Sections">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <DownloadResumeButton small />
        <ThemeToggle />
      </div>
    </header>
  );
}
