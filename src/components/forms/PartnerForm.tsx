"use client";

import { useEffect } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitPartner } from "@/app/partner/actions";
import {
  HONEYPOT,
  partnerInterestLabels,
  partnerSchema,
  type PartnerInput,
} from "@/lib/forms/schemas";
import { partnerInterest, type PartnerInterest } from "@/content/schema";
import { whatsappLink } from "@/lib/nav";
import { track } from "@/lib/track";
import { site } from "@/content/site";
import { useServerForm } from "./useServerForm";
import {
  ChipGroup,
  ConsentField,
  FormErrorBanner,
  Honeypot,
  SubmitButton,
  TextAreaField,
  TextField,
} from "./fields";
import { SuccessPanel } from "./SuccessPanel";

export function PartnerForm({
  token,
  initialInterest,
}: {
  token: React.ReactNode;
  initialInterest?: PartnerInterest;
}) {
  const { form, state, pending, formAction, onSubmit } = useServerForm<PartnerInput>({
    action: submitPartner,
    resolver: zodResolver(partnerSchema),
    defaultValues: initialInterest ? { interest: initialInterest } : undefined,
  });
  const {
    register,
    watch,
    formState: { errors },
  } = form;
  const prev = state.status === "error" ? state.values : undefined;
  const err = (k: keyof PartnerInput) => errors[k]?.message as string | undefined;
  const messageLength = (watch("message") ?? "").length;

  useEffect(() => {
    if (state.status === "ok") track("partner_submitted");
  }, [state.status]);

  if (state.status === "ok") {
    const name = state.firstName;
    return (
      <SuccessPanel
        location="partner-success"
        title={
          <>
            <span lang="urh">Migwo</span>
            {name ? `, ${name}! ` : "! "}
            Thank you.
          </>
        }
        body="Check your inbox for a confirmation email. An officer will contact you soon to talk about how you'd like to help."
        whatsappUrl={whatsappLink(
          site.contact.whatsapp,
          `Hello Atamu, I just sent a partnership enquiry on the website. My name is ${name}.`,
        )}
      />
    );
  }

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate className="relative grid gap-6">
      <p className="text-ink-soft text-sm">
        Fields marked <span className="text-coral-600">*</span> are required.
      </p>
      <FormErrorBanner
        message={state.status === "error" ? state.formError : undefined}
        whatsappUrl={whatsappLink(
          site.contact.whatsapp,
          "Hello Atamu, I'd like to support your work.",
        )}
      />
      <div className="grid gap-6 md:grid-cols-2">
        <TextField
          label="Full name"
          autoComplete="name"
          defaultValue={prev?.fullName}
          error={err("fullName")}
          {...register("fullName")}
        />
        <TextField
          label="Organisation"
          optional
          autoComplete="organization"
          defaultValue={prev?.organisation}
          error={err("organisation")}
          {...register("organisation")}
        />
        <TextField
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          defaultValue={prev?.email}
          error={err("email")}
          {...register("email")}
        />
        <TextField
          label="Phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0803 123 4567"
          defaultValue={prev?.phone}
          error={err("phone")}
          {...register("phone")}
        />
      </div>
      <ChipGroup
        legend="What would you like to support?"
        name="interest"
        options={partnerInterest.options.map((v) => ({
          value: v,
          label: partnerInterestLabels[v],
        }))}
        defaultValue={prev?.interest ?? initialInterest}
        error={err("interest")}
        register={register as never}
      />
      <TextAreaField
        label="Message"
        placeholder="Tell us about yourself or your organisation, and how you'd like to help."
        hint={`${messageLength} / 1,000 characters (at least 20)`}
        maxLength={1000}
        defaultValue={prev?.message}
        error={err("message")}
        {...register("message")}
      />
      <ConsentField
        error={err("consent")}
        defaultChecked={prev?.consent === "on"}
        {...register("consent")}
      >
        I agree to be contacted by Atamu Social Club about this enquiry. See our{" "}
        <Link href="/privacy" className="text-ink underline">
          privacy notice
        </Link>
        .
      </ConsentField>
      <Honeypot name={HONEYPOT} />
      {token}
      <SubmitButton pending={pending}>Send enquiry</SubmitButton>
    </form>
  );
}
