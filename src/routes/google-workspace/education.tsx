import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead } from "@/components/page/RestoredPage";
import { restoredPages } from "@/content/restored-pages";

const page = restoredPages["/google-workspace/education"];

export const Route = createFileRoute("/google-workspace/education")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
