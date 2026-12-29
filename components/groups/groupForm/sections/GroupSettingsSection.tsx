import type { UseFormRegister } from "react-hook-form";
import { Select } from "@/components/ui/Select";
import { GroupPrivacy, PRIVACY_NAMES } from "@/types/groups.types";
import type { GroupFormValues } from "./GroupIdentitySection";

const PRIVACY_OPTIONS = Object.values(GroupPrivacy).map((value) => ({
  value,
  label: PRIVACY_NAMES[value],
}));

export const GroupSettingsSection = ({
  register,
}: {
  register: UseFormRegister<GroupFormValues>;
}) => (
  <Select
    label="ვინ ხედავს ჯგუფს"
    options={PRIVACY_OPTIONS}
    {...register("privacy")}
  />
);
