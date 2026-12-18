import type { Metadata } from "next";
import { PageStub } from "@/components/ui/PageStub";

export const metadata: Metadata = { title: "Events" };

export default function Page() {
  return <PageStub kicker="Events" title="Where we meet next." milestone="M4" />;
}
