import { createFileRoute } from "@tanstack/react-router";
import { LogicStudio } from "@/components/logic-studio";

export const Route = createFileRoute("/logic")({ component: LogicPage });

function LogicPage() {
  return <LogicStudio />;
}
