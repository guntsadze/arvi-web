import { redirect } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

/** Old links; a chat now opens inside /messages. */
export default async function Page({ params }: PageProps) {
  const { id } = await params;
  redirect(`/messages?id=${encodeURIComponent(id)}`);
}
