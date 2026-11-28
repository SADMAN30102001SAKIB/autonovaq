import CustomDev from "@/views/CustomDev";
import { meta } from "@/lib/meta";

export const metadata = meta("bn", "custom");

export default function Page() {
  return <CustomDev lang="bn" />;
}
