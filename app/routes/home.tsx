import type { Route } from "./+types/home";
import { PrivateRoute } from "~/components/guards";
import { HomePage } from "~/pages/HomePage/HomePage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home - WorkRoom" },
    { name: "description", content: "Your AI studio workspace" },
  ];
}

export default function Home() {
  return (
    <PrivateRoute>
      <HomePage />
    </PrivateRoute>
  );
}
