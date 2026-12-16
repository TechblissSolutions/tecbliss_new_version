import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead } from "@/components/page/RestoredPage";
import { restoredPages } from "@/content/restored-pages";

const page = restoredPages["/google-workspace/comparison"];

export const Route = createFileRoute("/google-workspace/comparison")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
