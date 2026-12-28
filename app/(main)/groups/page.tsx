"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Plus, Search } from "lucide-react";
import { GroupCard } from "@/components/groups/GroupCard";
import { GroupForm } from "@/components/groups/groupForm/GroupForm";
import { GroupCardsSkeleton } from "@/components/loaders/GroupSkeletons";
import { Button } from "@/components/ui/Button";
import { useDebounce } from "@/hooks/useDebounce";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { cn } from "@/lib/utils";
import { groupsService } from "@/services/groups.service";
import type { ListedGroup } from "@/types/groups.types";

const PAGE_SIZE = 12;

export default function GroupsPage() {
  const [text, setText] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const search = useDebounce(text.trim(), 400);
  const { data, loading, error, refresh } = useInfiniteScroll<ListedGroup>(
    (page) => groupsService.getGroups(page, PAGE_SIZE, search),
    [search],
  );

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 py-10">
      <h1 className="sr-only">ჯგუფები</h1>

      <div className="mb-4 flex gap-2">
        <div className="relative min-w-0 flex-1">
          <Search
            size={18}
            className="absolute top-1/2 left-3 -translate-y-1/2 text-text-secondary"
          />
          <input
            type="search"
            aria-label="ჯგუფების ძებნა"
            placeholder="ძებნა..."
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="glass h-10 w-full rounded-md border border-border bg-surface-1 pr-3 pl-10 text-sm text-text-primary placeholder:text-text-secondary focus:border-highlight focus:outline-none"
          />
        </div>
        <Button onClick={() => setIsCreating(true)} className="shrink-0">
          <Plus size={18} />
          <span className="max-sm:sr-only">ჯგუფის დამატება</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {data.map((group) => (
          <GroupCard key={group.id} group={group} />
        ))}
      </div>

      {loading && (
        <div className={cn(data.length > 0 && "mt-4")}>
          <GroupCardsSkeleton count={data.length > 0 ? 2 : 4} />
        </div>
      )}
      {error && <p className="py-16 text-center text-error">{error}</p>}
      {!loading && !error && data.length === 0 && (
        <p className="py-16 text-center text-text-secondary">
          {search ? "ასეთი ჯგუფი ვერ მოიძებნა" : "ჯგუფი ჯერ არ არის"}
        </p>
      )}

      <AnimatePresence>
        {isCreating && (
          <GroupForm onClose={() => setIsCreating(false)} onSuccess={refresh} />
        )}
      </AnimatePresence>
    </div>
  );
}
