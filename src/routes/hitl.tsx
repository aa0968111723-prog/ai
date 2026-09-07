import { createFileRoute } from "@tanstack/react-router";
import { HitlStudio } from "@/components/hitl-studio";

export const Route = createFileRoute("/hitl")({ component: HitlPage });

function HitlPage() {
  return <HitlStudio />;
}
