"use client";
import { useSession, signOut } from "next-auth/react";
import Sidebar from "../components/Sidebar";

export default function DashboardLayout({ children }) {
  const { data: session, status } = useSession();

  if (status === "loading") return <div>Loading...</div>;
  if (!session) return <div>Access Denied</div>;

  return (
    <div className="d-flex">
      <Sidebar role={session.user.role} onLogout={() => signOut({ callbackUrl: "/" })} />
      <main className="flex-grow-1 p-4 bg-light min-vh-100">{children}</main>
    </div>
  );
}
