import Home from "@/views/Home";
import { meta } from "@/lib/meta";

export const metadata = meta("bn", "home");

export default function Page() {
  return <Home lang="bn" />;
}
