import type { Metadata } from "next";
import { PageStub } from "@/components/ui/PageStub";

export const metadata: Metadata = { title: "Our Story" };

export default function Page() {
  return (
    <PageStub kicker="Our Story" title="Thirty-five years of Unity & Progress." milestone="M4" />
  );
}
