import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead } from "@/components/page/RestoredPage";
import { restoredPages } from "@/content/restored-pages";

const page = restoredPages["/google-workspace/reseller"];

export const Route = createFileRoute("/google-workspace/reseller")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
