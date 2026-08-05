import type { Route } from "./+types/home";
import { Dashboard } from "../dashboard/Dashboard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AI Investor Intelligence" },
    {
      name: "description",
      content: "Welcome to the AI Investor Intelligence platform!",
    },
  ];
}

export default function Home() {
  return <Dashboard />;
}
