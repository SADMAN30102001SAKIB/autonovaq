import About from "@/views/About";
import { meta } from "@/lib/meta";

export const metadata = meta("bn", "about");

export default function Page() {
  return <About lang="bn" />;
}
