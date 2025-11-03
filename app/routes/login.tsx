import type { Route } from "./+types/login";
import { PublicRoute } from "~/components/guards";
import LoginPage from "~/pages/LoginPage/LoginPage";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "Login - WorkRoom" },
    { name: "description", content: "Log in to access your projects" },
  ];
}

export default function Login() {
  return (
    <PublicRoute delayRedirect>
      <LoginPage />
    </PublicRoute>
  );
}
