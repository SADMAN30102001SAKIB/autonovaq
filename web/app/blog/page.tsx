import Blog from "@/views/Blog";
import { meta } from "@/lib/meta";

export const metadata = meta("en", "blog");

export default function Page() {
  return <Blog lang="en" />;
}
