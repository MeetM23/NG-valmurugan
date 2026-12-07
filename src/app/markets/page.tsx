import { redirect } from "next/navigation";

/** Not part of the approved site structure; kept as a redirect so old links still resolve. */
export default function Page() {
  redirect("/international-business");
}
