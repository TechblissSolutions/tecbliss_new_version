import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead } from "@/components/page/RestoredPage";
import { restoredPages } from "@/content/restored-pages";

const page = restoredPages["/microsoft-365/education"];

export const Route = createFileRoute("/microsoft-365/education")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
