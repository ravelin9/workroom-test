import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAppSelector } from "~/store/hooks";

interface PublicRouteProps {
  children: ReactNode;
  delayRedirect?: boolean;
}

export const PublicRoute = ({
  children,
  delayRedirect = false,
}: PublicRouteProps) => {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  if (isAuthenticated && !delayRedirect) {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
};
