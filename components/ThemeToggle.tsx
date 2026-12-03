"use client";

import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const attr = root.getAttribute("data-theme");
    const dark = attr
      ? attr === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be unavailable; the theme still switches for this visit */
    }
  }

  return (
    <button type="button" className={styles.toggle} onClick={toggle} aria-label="Switch colour theme">
      Theme
    </button>
  );
}
