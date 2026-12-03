import styles from "./ProfilePanel.module.css";

// Renders pretty-printed JSON with colour tokens, using React nodes (no innerHTML).
export default function JsonView({ value }: { value: unknown }) {
  const text = JSON.stringify(value, null, 2);
  const parts = text.split(/("(?:[^"\\]|\\.)*"\s*:?|\b\d+\b)/g);

  return (
    <pre className={styles.pre}>
      {parts.map((part, i) => {
        if (!part) return null;
        if (part.startsWith('"')) {
          const isKey = part.trimEnd().endsWith(":");
          return (
            <span key={i} className={isKey ? styles.key : styles.str}>
              {part}
            </span>
          );
        }
        if (/^\d+$/.test(part)) {
          return (
            <span key={i} className={styles.num}>
              {part}
            </span>
          );
        }
        return part;
      })}
    </pre>
  );
}
