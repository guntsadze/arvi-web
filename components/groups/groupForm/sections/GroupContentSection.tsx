import type { UseFormRegister } from "react-hook-form";
import { Textarea } from "@/components/ui/Textarea";
import type { GroupFormValues } from "./GroupIdentitySection";

export const GroupContentSection = ({
  register,
}: {
  register: UseFormRegister<GroupFormValues>;
}) => (
  <div className="space-y-6">
    <Textarea
      label="აღწერა"
      placeholder="რაზეა ეს ჯგუფი"
      rows={5}
      {...register("description")}
    />
    <Textarea
      label="წესები"
      placeholder="1. სპამი აკრძალულია"
      rows={5}
      {...register("rules")}
    />
  </div>
);
