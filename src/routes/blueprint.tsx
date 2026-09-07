import { createFileRoute } from "@tanstack/react-router";
import { BlueprintView } from "@/components/blueprint-view";

export const Route = createFileRoute("/blueprint")({ component: BlueprintPage });

function BlueprintPage() {
  return <BlueprintView />;
}
