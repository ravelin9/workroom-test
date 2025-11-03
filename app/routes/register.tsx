import type { Route } from "./+types/register";
import { PublicRoute } from "~/components/guards";
import RegistrationPage from "~/pages/RegistrationPage/RegistrationPage";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "Sign Up - WorkRoom" },
    { name: "description", content: "Create your account to start creating" },
  ];
}

export default function Register() {
  return (
    <PublicRoute delayRedirect>
      <RegistrationPage />
    </PublicRoute>
  );
}
