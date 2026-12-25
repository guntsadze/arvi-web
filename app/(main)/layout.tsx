"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { RightPanel } from "@/components/layout/RightPanel";
import { FloatingChatsContainer } from "@/components/messaging/floating/FloatingChatsContainer";
import { MessagingProvider } from "@/context/MessagingContext";
import { useAppSelector } from "@/store/hooks";
import { selectIsAuthenticated } from "@/store/slices/userSlice";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  return (
    <MessagingProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar />

        <main className="min-w-0 flex-1 border-x border-border">{children}</main>

        {isAuthenticated && (
          <>
            <RightPanel />
            <FloatingChatsContainer />
          </>
        )}
      </div>
    </MessagingProvider>
  );
}
