"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

// The form opens at once here, and its panel needs a browser page to lie on.
const CarForm = dynamic(
  () => import("@/components/cars/carForm/CarForm").then((m) => m.CarForm),
  { ssr: false },
);

/** Offers a new user to add their first car. Closing the form skips it. */
export default function OnboardingGaragePage() {
  const router = useRouter();
  const goToFeed = () => router.push("/feed");

  return <CarForm onClose={goToFeed} onSaved={goToFeed} />;
}
