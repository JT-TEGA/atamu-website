import type { Metadata } from "next";
import { PageStub } from "@/components/ui/PageStub";

export const metadata: Metadata = { title: "Join Atamu" };

export default function Page() {
  return <PageStub kicker="Join Atamu" title="Write the next chapter with us." milestone="M5" />;
}
