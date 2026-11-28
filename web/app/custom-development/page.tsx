import CustomDev from "@/views/CustomDev";
import { meta } from "@/lib/meta";

export const metadata = meta("en", "custom");

export default function Page() {
  return <CustomDev lang="en" />;
}
