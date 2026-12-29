"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CarSilhouette } from "./carForm/CarSilhouette";

interface CarImageProps {
  src: string;
  /** How wide the photo is drawn, so the browser loads a file of that size. */
  sizes: string;
  /** The shape of the outline that is there until the photo comes. */
  bodyType?: string | null;
  /** In sight as soon as the page opens, so it comes first and without a fade. */
  isInSight?: boolean;
}

/** A photo that fills its parent. Until it has loaded, an outline draws itself. */
export function CarImage(props: CarImageProps) {
  const { src, sizes, bodyType, isInSight = false } = props;
  const [state, setState] = useState<"loading" | "loaded" | "failed">(
    "loading",
  );
  const isLoaded = state === "loaded";

  return (
    <>
      {!isLoaded && (
        <span className="absolute inset-0 flex items-center justify-center bg-surface-2">
          <span className="flex w-3/4 max-w-72 justify-center">
            <CarSilhouette
              bodyType={bodyType ?? ""}
              isDrawing={state === "loading"}
            />
          </span>
        </span>
      )}
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        loading={isInSight ? "eager" : "lazy"}
        fetchPriority={isInSight ? "high" : undefined}
        onLoad={() => setState("loaded")}
        onError={() => setState("failed")}
        className={cn(
          "object-cover",
          // One in sight shows as it comes, without waiting for the scripts.
          !isInSight &&
            "transition-opacity duration-500 motion-reduce:transition-none",
          !isInSight && !isLoaded && "opacity-0",
        )}
      />
    </>
  );
}
