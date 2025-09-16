import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import type { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        email: { label: "Email", type: "email", placeholder: "raghava@example.com" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // List of admin users
        const admins = [
          {
            id: "1",
            name: "Raghava",
            email: "nallaraghavareddyreddy@gmail.com",
            username: "Raghava",
            password: "Raghava@630",
          },
          // Add more admins here
          {
            id: "2",
            name: "Jaladhar",
            email: "jaladhar@example.com",
            username: "Jaladhar",
            password: "Jaladhar@630",
          },
          {
            id: "3",
            name: "Sunil",
            email: "sunilvarmadannuri@gamil.com",
            username: "sunil",
            password: "sunil@630",
          },
          {
            id: "4",
            name: "kittu",
            email: "kittu@6304954983gamil.com",
            username: "kittu",
            password: "kittu@630",
          }
        ];
        const found = admins.find(
          (admin) =>
            credentials?.username === admin.username &&
            credentials?.email === admin.email &&
            credentials?.password === admin.password
        );
        if (found) {
          return { id: found.id, name: found.name, email: found.email, isAdmin: true };
        }
        return null;
      }
    })
  ],
  session: {
    strategy: "jwt"
  },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, user }) {
      if (user && typeof user === 'object' && 'isAdmin' in user) {
        (token as any).isAdmin = (user as any).isAdmin;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).isAdmin = (token as any).isAdmin;
      }
      return session;
    },
  },
};

// Suppress TypeScript warning for handler type
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const handler = NextAuth(authOptions) as any;
export { handler as GET, handler as POST };
