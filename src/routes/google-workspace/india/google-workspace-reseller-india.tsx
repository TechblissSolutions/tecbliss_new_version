import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead } from "@/components/page/RestoredPage";
import { restoredPages } from "@/content/restored-pages";

const page = restoredPages["/google-workspace/india/google-workspace-reseller-india"];

export const Route = createFileRoute("/google-workspace/india/google-workspace-reseller-india")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
