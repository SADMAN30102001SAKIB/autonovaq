import Blog from "@/views/Blog";
import { meta } from "@/lib/meta";

export const metadata = meta("bn", "blog");

export default function Page() {
  return <Blog lang="bn" />;
}
