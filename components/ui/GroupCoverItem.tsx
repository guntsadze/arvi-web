"use client";

import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";
import ImageUploader from "./ImageUploader";
import Image from "next/image";

interface GroupCoverItemProps {
  group: {
    id: string;
    name: string;
    coverPhoto?: any;
  };
  isOwner?: boolean;
  className?: string;
}

export const GroupCoverItem = ({
  group,
  isOwner = false,
  className,
}: GroupCoverItemProps) => {
  const coverUrl =
    typeof group?.coverPhoto === "string"
      ? group.coverPhoto
      : group?.coverPhoto?.url;

  return (
    <div
      className={cn(
        "h-48 md:h-64 bg-surface-1 relative group/cover overflow-hidden border-b border-border",
        className,
      )}
    >
      {/* Cover photo */}
      {coverUrl && (
        <Image
          src={coverUrl}
          alt={`${group.name} cover`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="w-full h-full object-cover opacity-50 group-hover/cover:opacity-40 transition-opacity duration-500"
        />
      )}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-surface-1 to-transparent" />

      {/* Upload UI (Only for Owner on Hover) */}
      {isOwner && (
        <div className="dark absolute inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-[2px] opacity-0 group-hover/cover:opacity-100 transition-all duration-300">
          <div className="flex flex-col items-center gap-3">
            <div className="transform scale-125">
              <ImageUploader id={group.id} type="cover" context="group" />
            </div>
            <span className="font-mono text-[11px] text-accent uppercase tracking-[0.2em] bg-black/80 px-3 py-1.5 border border-accent/30 shadow-2xl">
              Update_Cover_Protocol
            </span>
          </div>
        </div>
      )}

      {/* 5. Decorative Industrial Corners */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-border opacity-50" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-border opacity-50" />
    </div>
  );
};
