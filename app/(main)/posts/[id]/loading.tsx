import { PostsSkeleton } from "@/components/loaders/ListSkeletons";

export default function PostLoading() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <PostsSkeleton count={1} />
    </div>
  );
}
