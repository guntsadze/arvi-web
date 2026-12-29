import type { Metadata } from "next";
import { Suspense } from "react";
import { OpenCarPanel } from "@/components/cars/OpenCarPanel";
import { Feed } from "@/components/feed/Feed";
import { RestoredNotice } from "@/components/feed/RestoredNotice";
import { getFirstPosts } from "@/services/feed.server.service";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col gap-2 px-4 py-10">
      <h1 className="sr-only">სიახლეები</h1>
      {/* Not awaited: the page goes out first, the posts follow. */}
      <Feed firstPosts={getFirstPosts()} />
      <Suspense>
        <RestoredNotice />
        <OpenCarPanel />
      </Suspense>
    </div>
  );
}
