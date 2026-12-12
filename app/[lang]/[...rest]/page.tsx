import { notFound } from "next/navigation";

// With the root layout under app/[lang], a URL that matches no page needs
// a route of its own to reach app/[lang]/not-found.tsx (in the reader's
// language, with a 404 status).
export default function CatchAll() {
  notFound();
}
