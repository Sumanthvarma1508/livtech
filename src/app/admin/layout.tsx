import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { adminConfigured } from "@/lib/auth";

export const metadata: Metadata = {
  title: {
    default: "Admin Dashboard",
    template: "%s | Admin — Livtech",
  },
  robots: { index: false, follow: false },
};

export default async function AdminRootLayout({ children }: { children: React.ReactNode }) {
  // Decide per request (not at build time) so enabling admin only needs env vars + restart.
  await connection();
  // Admin switched off (credentials not configured): behave as if it doesn't exist.
  if (!adminConfigured()) notFound();
  return children;
}
