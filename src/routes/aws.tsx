import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/aws")({
  component: () => <Outlet />,
});
