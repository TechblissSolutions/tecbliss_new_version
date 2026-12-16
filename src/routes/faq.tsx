import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead } from "@/components/page/RestoredPage";
import { restoredPages } from "@/content/restored-pages";

const page = restoredPages["/faq"];

export const Route = createFileRoute("/faq")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
