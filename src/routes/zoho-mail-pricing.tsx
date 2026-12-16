import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead } from "@/components/page/RestoredPage";
import { restoredPages } from "@/content/restored-pages";

const page = restoredPages["/zoho-mail-pricing"];

export const Route = createFileRoute("/zoho-mail-pricing")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
