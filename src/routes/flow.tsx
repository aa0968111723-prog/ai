import { createFileRoute } from "@tanstack/react-router";
import { FlowStudio } from "@/components/flow-studio";

export const Route = createFileRoute("/flow")({ component: FlowPage });

function FlowPage() {
  return <FlowStudio />;
}
