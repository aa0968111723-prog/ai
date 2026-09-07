import { createFileRoute } from "@tanstack/react-router";
import { TeachStudio } from "@/components/teach-studio";

export const Route = createFileRoute("/teach")({ component: TeachPage });

function TeachPage() {
  return <TeachStudio />;
}
