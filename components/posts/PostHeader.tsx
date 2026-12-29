import { formatDistanceToNow } from "date-fns";
import { ka } from "date-fns/locale";
import { HoverLink } from "@/components/ui/HoverLink";
import { fullNameOf } from "@/lib/personName";
import { PostMenu } from "./PostMenu";
import { UserAvatarItem } from "../ui/UserAvatarItem";

interface PostHeaderProps {
  user: any;
  createdAt: string;
  onEdit: () => void;
  onDelete: () => void;
  isOwner: boolean;
  online: boolean;
}

export function PostHeader({
  user,
  createdAt,
  onEdit,
  onDelete,
  isOwner,
  online,
}: PostHeaderProps) {
  return (
    <div className="flex items-center justify-between p-4 border-b border-border">
      <HoverLink
        href={`/profile/${user?.username}`}
        className="flex items-center gap-3 group/user"
      >
        <UserAvatarItem
          user={user}
          showName={false}
          size="sm"
          isOnline={online}
          disableLink={true}
        />
        <div>
          <div className="flex items-center gap-2">
            <p className="font-bold text-text-primary text-base group-hover/user:text-accent transition-colors">
              {fullNameOf(user)}
            </p>
            <span className="text-sm text-text-secondary">
              @{user?.username}
            </span>
          </div>
          <p className="text-xs text-text-secondary flex items-center gap-2">
            {formatDistanceToNow(new Date(createdAt), {
              addSuffix: true,
              locale: ka,
            })}
          </p>
        </div>
      </HoverLink>
      <PostMenu onEdit={onEdit} onDelete={onDelete} isOwner={isOwner} />
    </div>
  );
}
