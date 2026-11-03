import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/content/legal";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: terms.title, description: terms.description, path: "/terms" });

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}
