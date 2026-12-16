import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead } from "@/components/page/RestoredPage";
import { restoredPages } from "@/content/restored-pages";

const page = restoredPages["/terms-and-conditions"];

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
