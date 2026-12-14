import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/microsoft-365")({
  component: () => <Outlet />,
});
