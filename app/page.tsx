import Home from "@/views/Home";
import { meta } from "@/lib/meta";

export const metadata = meta("en", "home");

export default function Page() {
  return <Home lang="en" />;
}
