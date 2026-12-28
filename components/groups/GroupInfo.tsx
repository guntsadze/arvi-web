import type { ReactNode } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { ka } from "date-fns/locale";
import { Info, Pencil } from "lucide-react";
import { PanelButton } from "@/components/right-panel/PanelButton";
import { PanelCard } from "@/components/right-panel/PanelCard";
import { UserPhoto } from "@/components/user/UserPhoto";
import { fullNameOf } from "@/lib/personName";
import { getProfileHref } from "@/lib/utils";
import { PRIVACY_NAMES, type Group } from "@/types/groups.types";

interface GroupInfoProps {
  group: Group;
  /** Missing when the viewer may not change it. */
  onEdit?: () => void;
}

/** What the group is for, who runs it and its rules. */
export function GroupInfo({ group, onEdit }: GroupInfoProps) {
  const { description, rules, owner } = group;

  return (
    <PanelCard
      icon={Info}
      title="ჯგუფის შესახებ"
      action={
        onEdit && (
          <PanelButton icon={Pencil} label="რედაქტირება" onClick={onEdit} />
        )
      }
    >
      <div className="space-y-4 px-3 pt-1 pb-2 text-sm">
        {description && <LongText>{description}</LongText>}

        {owner && (
          <Link
            href={getProfileHref(owner.username)}
            className="group flex items-center gap-2.5"
          >
            <UserPhoto avatar={owner.avatar} size="row" isSquare />
            <span className="min-w-0">
              <span className="block truncate font-medium text-text-primary group-hover:underline">
                {fullNameOf(owner)}
              </span>
              <span className="block text-xs text-text-secondary">
                ადმინისტრატორი
              </span>
            </span>
          </Link>
        )}

        <dl className="space-y-1.5">
          <Fact name="შეიქმნა">
            {format(new Date(group.createdAt), "d MMMM yyyy", { locale: ka })}
          </Fact>
          <Fact name="წევრი">
            {group._count?.members ?? group.membersCount}
          </Fact>
          <Fact name="პოსტი">{group._count?.posts ?? group.postsCount}</Fact>
          <Fact name="ხილვადობა">{PRIVACY_NAMES[group.privacy]}</Fact>
        </dl>

        {rules && (
          <div className="space-y-1">
            <h3 className="font-semibold text-text-primary">წესები</h3>
            <LongText>{rules}</LongText>
          </div>
        )}
      </div>
    </PanelCard>
  );
}

const LongText = ({ children }: { children: string }) => (
  <p className="break-words whitespace-pre-wrap text-text-secondary">
    {children}
  </p>
);

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="flex justify-between gap-3">
    <dt className="text-text-secondary">{name}</dt>
    <dd className="text-text-primary">{children}</dd>
  </div>
);
