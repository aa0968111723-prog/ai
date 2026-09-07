import { createFileRoute } from "@tanstack/react-router";
import { MultimodalLab } from "@/components/multimodal-lab";

export const Route = createFileRoute("/multimodal")({ component: MultimodalPage });

function MultimodalPage() {
  return <MultimodalLab />;
}
