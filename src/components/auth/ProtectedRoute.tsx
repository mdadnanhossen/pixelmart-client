
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: string[];
}

const ProtectedRoute = ({
  children,
  allowedRoles,
}: ProtectedRouteProps) => {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [redirecting, setRedirecting] = useState(false);

  const user = session?.user;

  useEffect(() => {
    if (isPending) return;

    if (!user) {
      setRedirecting(true);
      router.replace("/login");
      return;
    }

    if (!allowedRoles.includes(user.role || "")) {
      setRedirecting(true);

      const dashboardPath =
        user.role === "Admin"
          ? "/admin"
          : user.role === "Seller"
            ? "/seller"
            : "/dashboard";

      router.replace(dashboardPath);
    }
  }, [user, isPending, allowedRoles, router]);

  if (isPending || redirecting) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
          <p className="mt-4 text-sm text-gray-500">
            Verifying access...
          </p>
        </div>
      </div>
    );
  }

  if (!user || !allowedRoles.includes(user.role || "")) {
    return null;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
