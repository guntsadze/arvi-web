"use client";

import { useParams, useRouter } from "next/navigation";
import { ListingView } from "@/components/marketplace/listing/ListingView";

/** A listing opened by its link. Inside the market it opens in the list. */
export default function ListingPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const goToMarket = () => router.push("/marketplace");

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <ListingView id={id} onRemoved={goToMarket} onBack={goToMarket} />
      </div>
    </div>
  );
}
