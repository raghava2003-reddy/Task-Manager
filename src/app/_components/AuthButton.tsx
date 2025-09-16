"use client";
import { signOut, useSession } from "next-auth/react";

export default function AuthButton() {
  const { data: session, status } = useSession();

  if (status === "loading") return null;

  if (session) {
    return (
      <div className="flex items-center gap-2">
        {session.user && (session.user as any).isAdmin && (
          <a
            href="/admin-login"
            className="ml-4 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded shadow transition-colors"
          >
            Admin
          </a>
        )}
        <button
          onClick={() => signOut()}
          className="ml-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded shadow transition-colors"
        >
          Sign Out
        </button>
      </div>
    );
  }
  return (
    <a
      href="/signin"
      className="ml-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded shadow transition-colors"
    >
      Sign In
    </a>
  );
}
