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

        {/* The top bar of small screens lies over the page. In the dark theme
            this column is pure black, so its cards and the side columns stand out. */}
        <main className="min-w-0 flex-1 border-x border-border bg-background pt-16 lg:pt-0 dark:[--background:0_0%_0%]">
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
