"use client";

import { MotionConfig } from "framer-motion";
import { AuthModal } from "@/components/auth/AuthModal";
import { AuthProvider } from "./AuthProvider";
import { ReduxProvider } from "./ReduxProvider";

/**
 * Drawn on the server too: with `ssr: false` here the whole site would be an
 * empty page until its scripts have loaded.
 */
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
