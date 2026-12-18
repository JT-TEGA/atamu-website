import type { Metadata } from "next";
import { PageStub } from "@/components/ui/PageStub";

export const metadata: Metadata = { title: "Leadership" };

export default function Page() {
  return <PageStub kicker="Leadership" title="The people who carry the club." milestone="M4" />;
}
