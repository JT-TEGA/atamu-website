import type { Metadata } from "next";
import { PageStub } from "@/components/ui/PageStub";

export const metadata: Metadata = { title: "Privacy" };

export default function Page() {
  return <PageStub kicker="Privacy" title="How we handle your details." milestone="M4" />;
}
