import { createFileRoute } from "@tanstack/react-router";
import { ReplayStudio } from "@/components/replay-studio";

export const Route = createFileRoute("/replay")({ component: ReplayPage });

function ReplayPage() {
  return <ReplayStudio />;
}
