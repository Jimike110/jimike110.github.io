import { experienceDuration } from "./experience";

export const site = {
  url: "https://jimike.vercel.app",
  title: "Michael Oladoye — Software Engineer",
  description: `Michael Oladoye is a software engineer with ${experienceDuration}+ years of experience across production frontend and full-stack development, working with React, TypeScript, Node.js, Go and PostgreSQL.`,
  defaultTheme: "folia" as const,
  flags: {
    book: true,
    grain: true,
    customCursor: true,
    pageTurn: true,
    notes: true,
    archive: true,
    testimonials: false,
  },
};
