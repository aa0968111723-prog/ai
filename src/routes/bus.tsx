import { createFileRoute } from "@tanstack/react-router";
import { EventBusStudio } from "@/components/event-bus-studio";

export const Route = createFileRoute("/bus")({ component: BusPage });

function BusPage() {
  return <EventBusStudio />;
}
