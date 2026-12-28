import { GroupPrivacy, PRIVACY_NAMES } from "@/types/groups.types";

export const GroupSettingsSection = ({ register }: any) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div className="md:col-span-2">
      <label className="block text-sm text-text-secondary mb-2">
        ვინ ხედავს ჯგუფს
      </label>
      <select
        {...register("privacy")}
        className="w-full bg-surface-1 border border-border p-3 text-text-secondary text-sm focus:outline-none focus:border-accent/50 transition-colors"
      >
        {Object.values(GroupPrivacy).map((privacy) => (
          <option key={privacy} value={privacy}>
            {PRIVACY_NAMES[privacy]}
          </option>
        ))}
      </select>
    </div>
  </div>
);
