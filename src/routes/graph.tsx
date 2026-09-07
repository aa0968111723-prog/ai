import { createFileRoute } from "@tanstack/react-router";
import { AgentGraph } from "@/components/agent-graph";

export const Route = createFileRoute("/graph")({ component: GraphPage });

function GraphPage() {
  return <AgentGraph />;
}
