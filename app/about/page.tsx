import About from "@/views/About";
import { meta } from "@/lib/meta";

export const metadata = meta("en", "about");

export default function Page() {
  return <About lang="en" />;
}
