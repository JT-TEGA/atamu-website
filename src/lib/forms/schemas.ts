import { z } from "zod";
import { partnerInterest, type PartnerInterest } from "@/content/schema";

/**
 * One schema per form, shared by the browser (React Hook Form) and the server
 * action, so both sides apply exactly the same rules (PRD AC11.3 to AC11.5).
 */

const NG_LOCAL = /^0[789][01]\d{8}$/;
const NG_INTL = /^\+234[789][01]\d{8}$/;
const E164 = /^\+[1-9]\d{7,14}$/;

/** Strip spaces, dashes, dots and brackets so "0703 568 7408" validates. */
export const normalisePhone = (v: string) => v.replace(/[\s\-().]/g, "");

const text = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `Please enter your ${label}.`)
    .max(max, `Please keep this under ${max} characters.`);

const optionalText = (max: number) =>
  z.string().trim().max(max, `Please keep this under ${max} characters.`).optional().default("");

const email = z
  .string()
  .trim()
  .min(1, "Please enter your email address.")
  .max(200, "That email address is too long.")
  .pipe(z.email("That email doesn't look right. Check for typos, like a missing @."));

const phone = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `Please enter your ${label}.`)
    .max(24, "That number is too long.")
    .transform(normalisePhone)
    .refine(
      (v) => NG_LOCAL.test(v) || NG_INTL.test(v) || E164.test(v),
      "Use a Nigerian number like 0803 123 4567, or an international one starting with + and the country code.",
    );

/** Checkbox: `true` from React Hook Form, "on" from a plain HTML post (no JS). */
const consent = z
  .unknown()
  .refine(
    (v) => v === true || v === "on" || v === "true",
    "Please tick this box so we can contact you.",
  );

export const heardFromOptions = [
  "Friend or member",
  "Event",
  "Social media",
  "Search",
  "Other",
] as const;

export const joinSchema = z.object({
  firstName: text("first name", 60),
  lastName: text("last name", 60),
  email,
  whatsapp: phone("WhatsApp number"),
  hometown: text("hometown or LGA", 100),
  profession: text("profession", 100),
  location: text("city and country", 100),
  heardFrom: z.enum(heardFromOptions).or(z.literal("")).nullish(),
  referrer: optionalText(100),
  consent,
});
export type JoinInput = z.input<typeof joinSchema>;
export type JoinData = z.output<typeof joinSchema>;

export const partnerInterestLabels: Record<PartnerInterest, string> = {
  "annual-retreat": "Annual Retreat",
  "education-fund": "Education Endowment Fund",
  "medical-outreach": "Medical Outreach",
  other: "Other",
};

export const partnerSchema = z.object({
  fullName: text("full name", 120),
  organisation: optionalText(120),
  email,
  phone: phone("phone number"),
  interest: z
    .string()
    .nullish()
    .refine(
      (v): v is PartnerInterest => partnerInterest.safeParse(v).success,
      "Please choose the area you'd like to support.",
    ),
  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more (at least 20 characters).")
    .max(1000, "Please keep your message under 1,000 characters."),
  consent,
});
export type PartnerInput = z.input<typeof partnerSchema>;
export type PartnerData = z.output<typeof partnerSchema>;

/** What every form server action returns (PRD section 11). */
export type FormResult =
  | { status: "idle" }
  | { status: "ok"; firstName: string }
  | {
      status: "error";
      fieldErrors?: Record<string, string>;
      formError?: string;
      values?: Record<string, string>;
    };

/** Field names that are not part of the data: honeypot and signed timestamp. */
export const HONEYPOT = "website";
export const TOKEN = "_t";
