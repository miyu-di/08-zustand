import type { Metadata } from "next";
import NoteForm from "@/components/NoteForm/NoteForm";
import { OG_IMAGE, SITE_URL } from "@/lib/config";
import css from "./CreateNote.module.css";

export const metadata: Metadata = {
  title: "Create note | NoteHub",
  description:
    "Create a new note in NoteHub. Your draft is saved automatically.",
  openGraph: {
    title: "Create note | NoteHub",
    description:
      "Create a new note in NoteHub. Your draft is saved automatically.",
    url: `${SITE_URL}/notes/action/create`,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "NoteHub" }],
  },
};

export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
