"use client";

import { useRouter } from "next/navigation";
import { CarForm } from "@/components/cars/carForm/CarForm";

/** Offers a new user to add their first car. Closing the form skips it. */
export default function OnboardingGaragePage() {
  const router = useRouter();
  const goToFeed = () => router.push("/feed");

  return <CarForm onClose={goToFeed} onSaved={goToFeed} />;
}
