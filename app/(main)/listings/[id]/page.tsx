"use client";

import React, { useEffect, useState } from "react";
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
import { DeleteListingModal } from "@/components/marketplace/listing/DeleteListingModal";
import { usePresence } from "@/context/PresenceContext";

const ListingDetailPage: React.FC = () => {
  const { id } = useParams();
  const router = useRouter();
  const currentUser = useAppSelector(selectCurrentUser);
  const { isUserOnline } = usePresence();
  const [listing, setListing] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (id) {
      marketplaceService
        .getListingById(id as string)
        .then(setListing)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await marketplaceService.deleteListing(listing.id);
      router.push("/marketplace");
    } catch (err) {
      console.error("Delete failed:", err);
      setDeleting(false);
    }
  };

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
                onDelete={() => setDeleteOpen(true)}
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
          // server response-ს merge ვუკეთებთ არსებულ listing-ში
          setListing((prev: any) => ({ ...prev, ...updated }));
          setEditOpen(false);
        }}
        updateFn={(id, data) => marketplaceService.updateListing(id, data)}
      />

      <DeleteListingModal
        isOpen={deleteOpen}
        title={listing.title}
        onConfirm={handleDelete}
        onCancel={() => setDeleteOpen(false)}
        loading={deleting}
      />
    </div>
  );
};

export default ListingDetailPage;
