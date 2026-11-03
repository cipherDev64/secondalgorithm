import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/content/legal";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({ title: privacy.title, description: privacy.description, path: "/privacy" });

export default function PrivacyPage() {
  return <LegalPage doc={privacy} />;
}
