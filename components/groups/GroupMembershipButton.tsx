import { Check, LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useGroupMembership } from "@/hooks/useGroupMembership";

interface GroupMembershipButtonProps {
  groupId: string;
  initialIsMember?: boolean;
}

/** Joins the group, or leaves it once inside. */
export function GroupMembershipButton({
  groupId,
  initialIsMember,
}: GroupMembershipButtonProps) {
  const membership = useGroupMembership(groupId, initialIsMember);
  const { isMember, isLoading, error, toggleMembership } = membership;

  return (
    <div>
      <Button
        variant={isMember ? "secondary" : "primary"}
        isLoading={isLoading}
        onClick={toggleMembership}
        className="group/leave"
      >
        {isMember ? <MemberLabel /> : "გაწევრიანება"}
      </Button>
      {error && <p className="mt-1 text-sm text-error">{error}</p>}
    </div>
  );
}

/** Both texts share one place, so the button keeps its width on hover. */
function MemberLabel() {
  return (
    <span className="grid *:col-start-1 *:row-start-1 *:flex *:items-center *:justify-center *:gap-2">
      <span className="group-hover/leave:invisible">
        <Check size={16} className="text-success" />
        წევრი ხარ
      </span>
      <span className="invisible group-hover/leave:visible">
        <LogOut size={16} />
        დატოვება
      </span>
    </span>
  );
}
