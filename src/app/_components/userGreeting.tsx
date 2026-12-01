"use client";

import { useSession } from "~/app/auth-client";

export function UserGreeting() {
  const { data: session } = useSession();

  if (!session?.user) return <h2>Welcome, User!</h2>;

  const { user } = session;

  return <h2>Welcome, {user.name || "User"}!</h2>;
}
