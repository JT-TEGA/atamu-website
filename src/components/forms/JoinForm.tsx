"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitJoin } from "@/app/join/actions";
import { heardFromOptions, HONEYPOT, joinSchema, type JoinInput } from "@/lib/forms/schemas";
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
  TextField,
} from "./fields";
import { SuccessPanel } from "./SuccessPanel";
import Link from "next/link";

export function JoinForm({ token }: { token: React.ReactNode }) {
  const { form, state, pending, formAction, onSubmit } = useServerForm<JoinInput>({
    action: submitJoin,
    resolver: zodResolver(joinSchema),
  });
  const {
    register,
    formState: { errors },
  } = form;
  const prev = state.status === "error" ? state.values : undefined;
  const err = (k: keyof JoinInput) => errors[k]?.message as string | undefined;

  useEffect(() => {
    if (state.status === "ok") track("join_submitted");
  }, [state.status]);

  if (state.status === "ok") {
    const name = state.firstName;
    return (
      <SuccessPanel
        location="join-success"
        title={
          <>
            <span lang="urh">Migwo</span>
            {name ? `, ${name}! ` : "! "}
            We&apos;ve received you.
          </>
        }
        body="Check your inbox for a confirmation email. The General Secretary will be in touch soon. Want to say hello now?"
        whatsappUrl={whatsappLink(
          site.contact.whatsapp,
          `Hello Atamu, I just applied on the website. My name is ${name}.`,
        )}
      />
    );
  }

  return (
    <form
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      className="relative grid gap-6"
      aria-describedby="join-required-note"
    >
      <p id="join-required-note" className="text-ink-soft text-sm">
        Fields marked <span className="text-coral-600">*</span> are required.
      </p>
      <FormErrorBanner
        message={state.status === "error" ? state.formError : undefined}
        whatsappUrl={whatsappLink(site.contact.whatsapp, "Hello Atamu, I'd like to join the club.")}
      />
      <div className="grid gap-6 md:grid-cols-2">
        <TextField
          label="First name"
          autoComplete="given-name"
          defaultValue={prev?.firstName}
          error={err("firstName")}
          {...register("firstName")}
        />
        <TextField
          label="Last name"
          autoComplete="family-name"
          defaultValue={prev?.lastName}
          error={err("lastName")}
          {...register("lastName")}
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
          label="WhatsApp number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0803 123 4567"
          hint="Nigerian or international (+44…)."
          defaultValue={prev?.whatsapp}
          error={err("whatsapp")}
          {...register("whatsapp")}
        />
      </div>
      <TextField
        label="Hometown or LGA in Urhoboland"
        placeholder="e.g. Agbarho, Ughelli North"
        defaultValue={prev?.hometown}
        error={err("hometown")}
        {...register("hometown")}
      />
      <div className="grid gap-6 md:grid-cols-2">
        <TextField
          label="Profession"
          autoComplete="organization-title"
          placeholder="e.g. Banker, Engineer"
          defaultValue={prev?.profession}
          error={err("profession")}
          {...register("profession")}
        />
        <TextField
          label="City and country"
          placeholder="e.g. Lekki, Nigeria"
          defaultValue={prev?.location}
          error={err("location")}
          {...register("location")}
        />
      </div>
      <ChipGroup
        legend="How did you hear about us?"
        name="heardFrom"
        optional
        options={heardFromOptions.map((v) => ({ value: v, label: v }))}
        defaultValue={prev?.heardFrom}
        error={err("heardFrom")}
        register={register as never}
      />
      <TextField
        label="Referring member"
        optional
        placeholder="Who told you about Atamu?"
        defaultValue={prev?.referrer}
        error={err("referrer")}
        {...register("referrer")}
      />
      <ConsentField
        error={err("consent")}
        defaultChecked={prev?.consent === "on"}
        {...register("consent")}
      >
        I agree to be contacted by Atamu Social Club about membership. See our{" "}
        <Link href="/privacy" className="text-ink underline">
          privacy notice
        </Link>
        .
      </ConsentField>
      <Honeypot name={HONEYPOT} />
      {token}
      <SubmitButton pending={pending}>Send my interest</SubmitButton>
    </form>
  );
}
