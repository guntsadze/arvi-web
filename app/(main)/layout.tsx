"use client";

import { AppShell } from "@/components/layout/AppShell";
import { MessagingProvider } from "@/context/MessagingContext";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MessagingProvider>
      <AppShell>{children}</AppShell>
    </MessagingProvider>
  );
}
