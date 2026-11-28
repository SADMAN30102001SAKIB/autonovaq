import Guides from "@/views/Guides";
import { meta } from "@/lib/meta";

export const metadata = meta("bn", "guides");

export default function Page() {
  return <Guides lang="bn" />;
}
