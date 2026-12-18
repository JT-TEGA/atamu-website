import type { Metadata } from "next";
import { PageStub } from "@/components/ui/PageStub";

export const metadata: Metadata = { title: "What We Do" };

export default function Page() {
  return <PageStub kicker="What We Do" title="We gather, we teach, we heal." milestone="M4" />;
}
