import { createFileRoute } from "@tanstack/react-router";
import { RunStudio } from "@/components/run-studio";

export const Route = createFileRoute("/run")({ component: RunPage });

function RunPage() {
  return <RunStudio />;
}
