import { createFileRoute } from "@tanstack/react-router";
import { Observatory } from "@/components/observatory";

export const Route = createFileRoute("/observatory")({ component: ObservatoryPage });

function ObservatoryPage() {
  return <Observatory />;
}
