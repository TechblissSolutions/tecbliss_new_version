import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/ads-landing-page")({
  component: () => <Outlet />,
});
