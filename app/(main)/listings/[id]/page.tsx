"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { marketplaceService } from "@/services/marketplace.service";
import { PageHeader } from "@/components/ui/PageHeader";
import { MediaSlider } from "@/components/ui/MediaSlider";
import { UserAvatarItem } from "@/components/ui/UserAvatarItem";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import { EditListingPanel } from "@/components/marketplace/EditListingPanel";
import { InspectionReport } from "@/components/marketplace/inspection/InspectionReport";
import { CarSpecs } from "@/components/marketplace/listing/CarSpecs";
import { ListingPriceCard } from "@/components/marketplace/listing/ListingPriceCard";
import { ConfirmListingModal } from "@/components/marketplace/listing/ConfirmListingModal";
import { useListing } from "@/components/marketplace/listing/useListing";
import { usePresence } from "@/context/PresenceContext";

const CONFIRM_TEXT = {
  sold: {
    heading: "მანქანა გაიყიდა",
    message: "განცხადება მარკეტიდან მოიხსნება.",
    confirmLabel: "გაყიდულია",
  },
  delete: {
    heading: "განცხადების წაშლა",
    message: "განცხადება სამუდამოდ წაიშლება. მანქანა გარაჟში დარჩება.",
    confirmLabel: "წაშლა",
    danger: true,
  },
};

const ListingDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const currentUser = useAppSelector(selectCurrentUser);
  const { isUserOnline } = usePresence();
  const [editOpen, setEditOpen] = useState(false);
  const { listing, loading, merge, asking, ask, confirm, working, error } =
    useListing(id);

  if (loading)
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
      </div>
    );

  if (!listing) return null;

  const car = listing.car;
  const inspection = listing.vehicleInspections?.[0];
  const isOwner = currentUser?.id === listing.userId;
  const online = isUserOnline(listing.user.id);

  const mediaItems =
    car?.photos?.map((p: any) => ({
      url: p.url,
      mediaType: "IMAGE",
    })) || [];

  return (
    <div className="fixed inset-0 bg-background z-[60] overflow-y-auto selection:bg-accent/30">
      <div className="relative z-10 max-w-6xl mx-auto py-10 px-4">
        <PageHeader
          title={listing.title || `${car?.year} ${car?.make} ${car?.model}`}
          onBack={() => router.push("/marketplace")}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
          {/* ── LEFT ── */}
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-2xl overflow-hidden border border-border shadow-2xl bg-surface-1">
              <MediaSlider media={mediaItems} aspectRatio="aspect-[16/10]" />
            </div>

            <CarSpecs car={car} description={listing.description} />
            {inspection && <InspectionReport inspection={inspection} />}
          </div>

          {/* ── RIGHT SIDEBAR ── */}
          <div className="lg:col-span-4 space-y-6">
            <div className="sticky top-10 space-y-6">
              <ListingPriceCard
                listing={listing}
                isOwner={isOwner}
                onEdit={() => setEditOpen(true)}
                onSold={() => ask("sold")}
                onDelete={() => ask("delete")}
              />

              {/* Seller Card */}
              <UserAvatarItem
                user={listing.user}
                variant="card"
                isOnline={online}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── EDIT PANEL ── */}
      <EditListingPanel
        listing={listing}
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        onSave={(updated) => {
          merge(updated);
          setEditOpen(false);
        }}
        updateFn={(id, data) => marketplaceService.updateListing(id, data)}
      />

      <ConfirmListingModal
        isOpen={asking !== null}
        {...CONFIRM_TEXT[asking ?? "sold"]}
        listingTitle={listing.title}
        error={error}
        loading={working}
        onConfirm={confirm}
        onCancel={() => ask(null)}
      />
    </div>
  );
};

export default ListingDetailPage;
