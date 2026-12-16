import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/google-workspace")({
  component: () => <Outlet />,
});
