import { callBand } from "@/content/pages";
import { CallPanel } from "./CallPanel";

// Closing prompt shared by inner pages.
export function CallBand() {
  return <CallPanel heading={callBand.heading} />;
}
