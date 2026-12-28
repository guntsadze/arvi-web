export const GroupContentSection = ({ register }: any) => (
  <div className="space-y-8">
    <div>
      <label className="block text-sm text-text-secondary mb-2">აღწერა</label>
      <textarea
        {...register("description")}
        placeholder="რაზეა ეს ჯგუფი"
        className="w-full bg-surface-1 border border-border p-4 text-text-secondary text-sm h-32 focus:outline-none focus:border-accent/50 transition-colors resize-none"
      />
    </div>

    <div>
      <label className="block text-sm text-text-secondary mb-2">წესები</label>
      <textarea
        {...register("rules")}
        placeholder="1. სპამი აკრძალულია"
        className="w-full bg-surface-1 border border-border p-4 text-text-secondary text-sm h-32 focus:outline-none focus:border-accent/50 transition-colors resize-none"
      />
    </div>
  </div>
);
