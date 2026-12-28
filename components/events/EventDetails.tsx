import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Clock, MapPin, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { PhotoGallery } from "@/components/ui/gallery/PhotoGallery";
import { SidePanel } from "@/components/ui/SidePanel";
import { UserAvatarItem } from "@/components/ui/UserAvatarItem";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { eventsService } from "@/services/events.service";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { CarEvent } from "@/types/event.types";
import { AnswerButton } from "./AnswerButton";
import { EventForm } from "./EventForm";
import { whenText } from "./eventText";
import { GoingPeople } from "./GoingPeople";

interface EventDetailsProps {
  event: CarEvent;
  onChange: (changes: Partial<CarEvent>) => void;
  onRemoved: () => void;
}

/** Everything about one event: on its own page and unfolded in the schedule. */
export function EventDetails(props: EventDetailsProps) {
  const { event, onChange, onRemoved } = props;
  const isOwner = useAppSelector(selectCurrentUser)?.id === event.creatorId;
  const [isEditing, setIsEditing] = useState(false);
  const [isAsking, setIsAsking] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remove = async () => {
    setIsRemoving(true);
    setError(null);
    try {
      await eventsService.remove(event.id);
      onRemoved();
    } catch (err) {
      setError(getApiErrorMessage(err, "ივენთი ვერ წაიშალა"));
    }
    setIsRemoving(false);
  };

  return (
    // The width of the schedule, not of the window, decides the columns.
    <div className="@container">
      <div className="grid items-start gap-6 @2xl:grid-cols-2">
        <PhotoGallery photos={event.media} alt={event.title} />
        <div className="min-w-0 space-y-5">
          <div className="space-y-2 text-sm">
            <p className="flex gap-2">
              <Clock size={16} className="mt-0.5 shrink-0" />
              {whenText(event)}
            </p>
            <p className="flex gap-2 break-words">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              {[event.location, event.address].filter(Boolean).join(", ")}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <AnswerButton event={event} status="GOING" onAnswered={onChange} />
            <AnswerButton
              event={event}
              status="INTERESTED"
              onAnswered={onChange}
            />
          </div>

          {event.description && (
            <p className="text-base break-words whitespace-pre-wrap text-text-secondary">
              {event.description}
            </p>
          )}
          <GoingPeople event={event} />
          <UserAvatarItem user={event.creator} variant="card" />

          {isOwner && (
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setIsEditing(true)}>
                <Pencil size={16} />
                შეცვლა
              </Button>
              <Button variant="secondary" onClick={() => setIsAsking(true)}>
                <Trash2 size={16} />
                წაშლა
              </Button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isEditing && (
          <SidePanel title="ივენთის შეცვლა" onClose={() => setIsEditing(false)}>
            <EventForm
              event={event}
              onSaved={(saved) => {
                onChange(saved);
                setIsEditing(false);
              }}
            />
          </SidePanel>
        )}
      </AnimatePresence>
      <ConfirmModal
        isOpen={isAsking}
        heading="ივენთის წაშლა"
        message="ივენთი განრიგიდან წაიშლება."
        confirmLabel="წაშლა"
        subject={event.title}
        danger
        error={error}
        loading={isRemoving}
        onConfirm={remove}
        onCancel={() => setIsAsking(false)}
      />
    </div>
  );
}
