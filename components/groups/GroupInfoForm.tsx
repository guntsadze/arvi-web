import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { SidePanel } from "@/components/ui/SidePanel";
import { Textarea } from "@/components/ui/Textarea";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { groupsService } from "@/services/groups.service";
import type { Group, GroupInfoInput } from "@/types/groups.types";

interface GroupInfoFormProps {
  group: Group;
  onClose: () => void;
  onSaved: (info: GroupInfoInput) => void;
}

/** Changes what the group says about itself. Mount it to open it. */
export function GroupInfoForm(props: GroupInfoFormProps) {
  const { group, onClose, onSaved } = props;
  const [description, setDescription] = useState(group.description ?? "");
  const [rules, setRules] = useState(group.rules ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setIsSaving(true);
    setError(null);
    try {
      const info = await groupsService.updateInfo(group.id, {
        description,
        rules,
      });
      onSaved(info);
      onClose();
    } catch (err) {
      setError(getApiErrorMessage(err, "ინფორმაცია ვერ შეინახა"));
      setIsSaving(false);
    }
  };

  return (
    <SidePanel title="ჯგუფის შესახებ" onClose={onClose}>
      <form onSubmit={save} className="space-y-5">
        <Textarea
          label="რას ემსახურება ჯგუფი"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={1000}
          rows={6}
          autoFocus
        />
        <Textarea
          label="წესები"
          value={rules}
          onChange={(event) => setRules(event.target.value)}
          maxLength={3000}
          rows={8}
        />
        {error && <p className="text-sm text-error">{error}</p>}
        <Button type="submit" isLoading={isSaving} className="w-full">
          შენახვა
        </Button>
      </form>
    </SidePanel>
  );
}
