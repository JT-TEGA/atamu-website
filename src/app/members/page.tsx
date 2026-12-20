import type { Metadata } from "next";
import { members } from "@/content/members";
import { PageHeader } from "@/components/ui/PageHeader";
import { MemberDirectory } from "@/components/people/MemberDirectory";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Members",
  description:
    "Meet the members of the Atamu Social Club of Nigeria: Urhobo professionals in Lagos and beyond, with their photos, names and titles.",
};

export default function MembersPage() {
  return (
    <>
      <PageHeader
        kicker="Our members"
        title={
          <>
            The faces of <em className="text-teal-700">Atamu.</em>
          </>
        }
        intro="Urhobo sons and daughters in Lagos and beyond who keep the club going: at the retreat, in the outreach, and in each other's corner."
      />
      <section aria-label="Member directory" className="container-site pb-24 md:pb-32">
        <MemberDirectory members={members} />
        <div className="bg-cream-deep mt-20 flex flex-col items-start gap-6 rounded-lg p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <p className="text-h3 max-w-xl">Want to see your face here? Join the family.</p>
          <ButtonLink href="/join" arrow>
            Join Atamu
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
