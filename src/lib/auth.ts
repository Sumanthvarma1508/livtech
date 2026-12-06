import { timingSafeEqual } from "node:crypto";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

/**
 * The admin area is OFF unless all three are set on the server:
 *   AUTH_SECRET     – random string, e.g. `openssl rand -base64 32`
 *   ADMIN_EMAIL     – the admin login email
 *   ADMIN_PASSWORD  – a long, unique password
 * While any is missing, /admin and /api/auth respond 404.
 */
export function adminConfigured() {
  return Boolean(
    process.env.AUTH_SECRET?.trim() && process.env.ADMIN_EMAIL?.trim() && process.env.ADMIN_PASSWORD
  );
}

function safeEqual(a: string, b: string) {
  const A = Buffer.from(a);
  const B = Buffer.from(b);
  return A.length === B.length && timingSafeEqual(A, B);
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!adminConfigured()) return null;
        const email = String(credentials?.email ?? "").trim().toLowerCase();
        const password = String(credentials?.password ?? "");
        if (!email || !password) return null;

        const okEmail = safeEqual(email, process.env.ADMIN_EMAIL!.trim().toLowerCase());
        const okPassword = safeEqual(password, process.env.ADMIN_PASSWORD!);
        if (!okEmail || !okPassword) return null;

        return { id: "admin", email, name: "Admin", role: "SUPER_ADMIN" };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = (user as { role?: string }).role;
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { role?: unknown }).role = token.role;
      }
      return session;
    },
  },
  pages: {
    signIn: "/admin/login",
  },
  secret: process.env.AUTH_SECRET,
});
