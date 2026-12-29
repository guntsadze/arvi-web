import { cookies } from "next/headers";
import { API_URL } from "@/lib/api-url";

export async function serverGet<T>(
  path: string,
  signal?: AbortSignal,
): Promise<T> {
  const cookieStore = await cookies();

  const cookieHeader = cookieStore.toString();

  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieHeader,
    },
    cache: "no-store",
    signal,
  });

  if (response.status === 401) {
    throw new Error("401: Unauthorized");
  }

  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return response.json();
}
