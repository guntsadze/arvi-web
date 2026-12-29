import { HoverLink } from "@/components/ui/HoverLink";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CoverPhoto } from "@/components/ui/CoverPhoto";
import { UserPhoto } from "@/components/user/UserPhoto";
import { useGroupMembership } from "@/hooks/useGroupMembership";
import type { ListedGroup } from "@/types/groups.types";

/** A group in the list. The whole card opens it. */
export function GroupCard({ group }: { group: ListedGroup }) {
  const membership = useGroupMembership(group.id, group.isMember);
  const { isMember, isLoading, error, toggleMembership } = membership;
  const hasJustJoined = isMember && !group.isMember;

  return (
    <Card className="rise-in group relative flex h-full flex-col overflow-hidden">
      <CoverPhoto
        photo={group.coverPhoto ?? group.avatar}
        sizes="(max-width: 640px) 100vw, 360px"
        className="h-36"
      />

      <div className="flex flex-1 flex-col p-4">
        <HoverLink
          href={`/groups/${group.slug}`}
          className="truncate text-lg font-semibold text-text-primary after:absolute after:inset-0 group-hover:underline"
        >
          {group.name}
        </HoverLink>
        <p className="mb-4 line-clamp-2 text-sm text-text-secondary">
          {group.description}
        </p>

        <div className="mt-auto flex h-8 items-center gap-2 text-sm">
          <div className="flex pl-1.5">
            {group.members.map(({ id, avatar }) => (
              <span
                key={id}
                className="-ml-1.5 rounded-full ring-2 ring-surface-1"
              >
                <UserPhoto avatar={avatar} size="sm" />
              </span>
            ))}
          </div>
          <span className="text-text-secondary">
            {group.membersCount + (hasJustJoined ? 1 : 0)} წევრი
          </span>
          {isMember ? (
            <span className="ml-auto flex items-center gap-1 font-medium text-success">
              <Check size={15} />
              წევრი ხარ
            </span>
          ) : (
            <Button
              size="sm"
              isLoading={isLoading}
              onClick={toggleMembership}
              // Above the link that covers the card.
              className="relative z-10 ml-auto"
            >
              გაწევრიანება
            </Button>
          )}
        </div>
        {error && <p className="mt-2 text-sm text-error">{error}</p>}
      </div>
    </Card>
  );
}
