import { createFileRoute } from "@tanstack/react-router";
import { MemoryBrain } from "@/components/memory-brain";

export const Route = createFileRoute("/memory")({ component: MemoryPage });

function MemoryPage() {
  return <MemoryBrain />;
}
