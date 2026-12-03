# Harsh Kumar – Portfolio (Next.js)

Next.js 15 (App Router) + React 19 + TypeScript. Each section is its own component, styled with CSS Modules.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

Needs Node 18.18 or newer.

## Structure

```
app/
  layout.tsx        fonts, metadata, theme script
  page.tsx          assembles the sections
  globals.css       theme tokens, buttons, shared helpers
components/
  Header, Hero, About, Skills, Experience, Projects, Education, Contact, Footer
  ProfilePanel      client component: UI / API toggle in the hero
  JsonView          renders the API payload with colour tokens
  ThemeToggle       client component: light/dark switch
  DownloadResumeButton, SectionHeading, TimelineItem, ProjectCard
data/profile.ts     ALL content lives here
public/Harsh-Kumar-Resume.pdf
```

## Update content

- Edit `data/profile.ts` for text, skills, experience, projects and education.
- Add your LinkedIn and GitHub URLs under `profile.social`. Buttons appear only when a URL is set.
- Replace `public/Harsh-Kumar-Resume.pdf` with your latest resume (keep the filename, or change `resumeFile` in the data file).

## Deploy

Push to GitHub and import the repo on Vercel. No extra configuration is needed.
