"use client";

import { MainNav } from "@/components/layout/MainNav";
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

        {/* The top bar of small screens lies over the page. */}
        <main className="min-w-0 flex-1 border-x border-border pt-16 lg:pt-0">
          <MainNav />
          {children}
        </main>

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
