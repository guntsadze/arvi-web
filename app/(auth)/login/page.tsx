"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { AuthCard } from "@/components/auth/AuthCard";

export default function LoginPage() {
  return (
    // The address may carry an error, which a prebuilt page doesn't have yet.
    <Suspense fallback={<AuthCard />}>
      <LoginCard />
    </Suspense>
  );
}

function LoginCard() {
  const searchParams = useSearchParams();
  // Kept, because the address is cleaned right after.
  const [error] = useState(() => searchParams.get("error"));

  useEffect(() => {
    if (error) window.history.replaceState(null, "", "/login");
  }, [error]);

  return (
    <AuthCard
      initialError={
        error === "OAUTH_FAILED"
          ? "Google ავტორიზაცია ვერ მოხერხდა, სცადეთ ხელახლა"
          : undefined
      }
    />
  );
}
