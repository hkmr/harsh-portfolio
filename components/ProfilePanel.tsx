"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import JsonView from "./JsonView";
import styles from "./ProfilePanel.module.css";

type View = "ui" | "api";

const apiPayload = {
  name: profile.name,
  role: profile.role,
  experience_years: profile.yearsExperience,
  stack: profile.stack,
  highlights: {
    page_load_improvement: profile.highlights.pageLoadImprovement,
    app_downloads: profile.highlights.appDownloads,
    seo_gain: profile.highlights.seoGain,
  },
  open_to: profile.openTo,
};

export default function ProfilePanel() {
  const [view, setView] = useState<View>("ui");
  const chips = [...profile.stack.frontend, ...profile.stack.backend.slice(0, 3)];

  return (
    <div className={styles.panel}>
      <div className={styles.seg} role="tablist" aria-label="View the same profile two ways">
        <button
          type="button"
          role="tab"
          aria-selected={view === "ui"}
          data-tone="ui"
          onClick={() => setView("ui")}
        >
          What a visitor sees
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === "api"}
          data-tone="api"
          onClick={() => setView("api")}
        >
          What the API returns
        </button>
      </div>

      <div className={styles.view} role="tabpanel" aria-live="polite">
        {view === "ui" ? (
          <>
            <div className={styles.who}>
              <div className={styles.avatar}>{profile.initials}</div>
              <div>
                <b>{profile.name}</b>
                <span>
                  {profile.role}, {profile.yearsExperience}+ years
                </span>
              </div>
            </div>
            <div className={styles.chips}>
              {chips.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <div className={styles.stats}>
              <div data-tone="ui">
                <b>{profile.highlights.pageLoadImprovement}</b>faster initial load
              </div>
              <div data-tone="api">
                <b>{profile.highlights.appDownloads}</b>app downloads
              </div>
              <div data-tone="warm">
                <b>{profile.highlights.seoGain}</b>search ranking gain
              </div>
            </div>
            <p className={styles.hint}>Switch to the API tab to see the same data as a response.</p>
          </>
        ) : (
          <>
            <p className={styles.req}>GET /api/developers/harsh-kumar 200 OK</p>
            <JsonView value={apiPayload} />
          </>
        )}
      </div>
    </div>
  );
}
