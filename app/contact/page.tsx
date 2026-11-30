import Contact from "@/views/Contact";
import { meta } from "@/lib/meta";

export const metadata = meta("en", "contact");

export default function Page() {
  return <Contact lang="en" />;
}
