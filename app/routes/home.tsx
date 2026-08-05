import type { Route } from "./+types/home";
import { Dashboard } from "../components/Dashboard/Dashboard";
import { fetchDashboardData } from "../lib/metrics.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AI Investor Intelligence" },
    {
      name: "description",
      content: "Welcome to the AI Investor Intelligence platform!",
    },
  ];
}

export async function loader() {
  return fetchDashboardData();
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return <Dashboard data={loaderData} />;
}
