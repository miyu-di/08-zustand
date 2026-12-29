import type { Metadata } from "next";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { fetchNotes } from "@/lib/api";
import { OG_IMAGE, SITE_URL } from "@/lib/config";
import { NOTE_TAGS, type NoteTag } from "@/types/note";
import NotesClient from "./Notes.client";

interface FilteredNotesProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({
  params,
}: FilteredNotesProps): Promise<Metadata> {
  const { slug } = await params;
  const filter = slug[0];
  const label = filter === "all" ? "All notes" : `Notes tagged ${filter}`;
  const description =
    filter === "all"
      ? "Browse all your notes in NoteHub."
      : `Browse your notes filtered by the ${filter} tag in NoteHub.`;

  return {
    title: `${label} | NoteHub`,
    description,
    openGraph: {
      title: `${label} | NoteHub`,
      description,
      url: `${SITE_URL}/notes/filter/${filter}`,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "NoteHub" }],
    },
  };
}

export default async function FilteredNotes({ params }: FilteredNotesProps) {
  const { slug } = await params;
  const filter = slug[0];

  if (
    slug.length > 1 ||
    (filter !== "all" && !NOTE_TAGS.includes(filter as NoteTag))
  ) {
    notFound();
  }

  const tag = filter === "all" ? undefined : (filter as NoteTag);

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", 1, "", tag],
    queryFn: () => fetchNotes({ page: 1, perPage: 12, search: "", tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={filter} tag={tag} />
    </HydrationBoundary>
  );
}
