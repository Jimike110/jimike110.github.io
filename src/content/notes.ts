import type { Note } from "./types";

/**
 * Notes are intentionally empty of published articles. The three entries below
 * are drafts: they appear in the content file and in the "planned" list, but
 * not as published writing. Set `status: 'published'` and add `body` once the
 * article is ready.
 */
export const notes: Note[] = [
  {
    slug: "production-react-state",
    title: "What production React taught me about state",
    date: "2026",
    category: "Frontend",
    excerpt:
      "Deduplication, retries, optimistic updates and stale data are not edge cases. They are the normal weather of a production interface.",
    readingTime: "6 min",
    status: "published",
    // body: ["hello", "there"],
  },
  {
    slug: "learning-go-by-building",
    title: "Learning Go by building something someone needs",
    date: "2026",
    category: "Backend",
    excerpt:
      "A language is easier to learn when the next line of code has a consequence: an order, a permission, a booking that has to be correct.",
    readingTime: "5 min",
    status: "draft",
  },
  {
    slug: "ibadan-to-saint-petersburg",
    title: "From Ibadan to Saint Petersburg",
    date: "2025",
    category: "Personal",
    excerpt:
      "What changes when you move countries for an education, and what stays the same about the person doing the learning.",
    readingTime: "7 min",
    status: "draft",
  },
];

export const publishedNotes = notes.filter((n) => n.status === "published");
