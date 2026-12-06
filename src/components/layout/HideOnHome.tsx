"use client";

import { usePathname } from "next/navigation";
import { hidesLegacyChrome, isAdminRoute } from "@/lib/constants/themed-routes";

/** Renders children everywhere except the themed routes (own chrome) and the admin. */
export function HideOnHome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (hidesLegacyChrome(pathname)) return null;
  return <>{children}</>;
}

/** Renders children everywhere except the admin dashboard. */
export function HideOnAdmin({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (isAdminRoute(pathname)) return null;
  return <>{children}</>;
}
