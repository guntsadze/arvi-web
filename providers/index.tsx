"use client";
import { AuthModal } from "@/components/auth/AuthModal";
import { MotionConfig } from "framer-motion";
import dynamic from "next/dynamic";

const ReduxProvider = dynamic(
  () => import("@/providers/ReduxProvider").then((m) => m.ReduxProvider),
  { ssr: false },
);

const AuthProvider = dynamic(
  () => import("@/providers/AuthProvider").then((m) => m.AuthProvider),
  { ssr: false },
);

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // Someone who asked their device for less motion sees windows only fade.
    <MotionConfig reducedMotion="user">
      <ReduxProvider>
        <AuthProvider>{children}</AuthProvider>
        <AuthModal />
      </ReduxProvider>
    </MotionConfig>
  );
}
