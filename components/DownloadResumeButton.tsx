import { profile } from "@/data/profile";

interface Props {
  variant?: "primary" | "outline";
  small?: boolean;
}

export default function DownloadResumeButton({ variant = "primary", small = false }: Props) {
  const classes = ["btn", variant === "primary" ? "primary" : "", small ? "small" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <a className={classes} href={profile.resumeFile} download={profile.resumeFilename}>
      Download resume
    </a>
  );
}
