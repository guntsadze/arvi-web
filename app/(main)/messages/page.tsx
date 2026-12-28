import { Suspense } from "react";
import { ChatPageSkeleton } from "@/components/loaders/ChatPageSkeleton";
import MessagesClient from "./MessagesClient";

export default function Page() {
  return (
    <Suspense fallback={<ChatPageSkeleton />}>
      <MessagesClient />
    </Suspense>
  );
}
