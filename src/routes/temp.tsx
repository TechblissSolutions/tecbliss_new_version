import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead } from "@/components/page/RestoredPage";
import { restoredPages } from "@/content/restored-pages";

const page = restoredPages["/temp"];

export const Route = createFileRoute("/temp")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
