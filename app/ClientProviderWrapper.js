"use client";
import { SessionProvider } from "next-auth/react";

export default function ClientProviderWrapper({ children }) {
  return <SessionProvider>{children}</SessionProvider>;
}
