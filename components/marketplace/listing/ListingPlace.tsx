import { ExternalLink, MapPin } from "lucide-react";
import { PlaceMap } from "@/components/place/PlaceMap";
import type { ListingPlace as Place } from "@/types/place.types";

const GOOGLE_MAPS = "https://www.google.com/maps";

/** The way to the exact point. A neighbourhood is only shown, without a pin. */
const googleMapsLink = ({ latitude, longitude, isExact }: Place) => {
  const point = `${latitude},${longitude}`;
  return isExact
    ? `${GOOGLE_MAPS}/dir/?api=1&destination=${point}`
    : `${GOOGLE_MAPS}/@?api=1&map_action=map&center=${point}&zoom=15`;
};

interface ListingPlaceProps {
  city: string;
  /** Null when the seller did not mark it on the map. */
  place?: Place | null;
}

/** Where a buyer can see the car: the exact point, or just the neighbourhood. */
export function ListingPlace({ city, place }: ListingPlaceProps) {
  return (
    <>
      <div className="flex items-start justify-between gap-4 text-sm">
        <p className="flex min-w-0 gap-1.5 text-text-secondary">
          <MapPin size={15} className="mt-0.5 shrink-0" />
          <span className="min-w-0 break-words">
            {[place?.address, city].filter(Boolean).join(", ")}
          </span>
        </p>
        {place && (
          <a
            href={googleMapsLink(place)}
            target="_blank"
            rel="noreferrer"
            className="flex shrink-0 items-center gap-1.5 font-medium hover:underline"
          >
            {place.isExact ? "გზის ჩვენება" : "რუკაზე გადასვლა"}
            <ExternalLink size={15} />
          </a>
        )}
      </div>
      {place && (
        // Takes what is left beside a tall photo.
        <PlaceMap
          point={place}
          isArea={!place.isExact}
          className="max-h-96 min-h-48 flex-1"
        />
      )}
    </>
  );
}
