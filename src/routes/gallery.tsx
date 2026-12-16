import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead } from "@/components/page/RestoredPage";
import { restoredPages } from "@/content/restored-pages";

const page = restoredPages["/gallery"];

export const Route = createFileRoute("/gallery")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
