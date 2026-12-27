import { createFileRoute } from "@tanstack/react-router";
import { ConquestApp } from "@/components/conquest/ConquestApp";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <ConquestApp />;
}
