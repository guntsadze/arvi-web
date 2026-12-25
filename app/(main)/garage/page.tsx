import { redirect } from "next/navigation";

/** The garage is the first thing on the owner's own profile. */
export default function MyGaragePage() {
  redirect("/profile");
}
