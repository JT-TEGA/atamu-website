"use client";

import clsx from "clsx";
import { forwardRef, useId } from "react";

/**
 * Form primitives (PRD section 7): pill inputs, labels above, inline errors
 * linked with aria-describedby (AC11.3).
 */

const control =
  "w-full rounded-full border bg-cream-deep/60 px-5 py-3.5 text-base text-ink placeholder:text-ink-soft/60 transition-colors outline-none focus:bg-white focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20";

function controlState(error?: string) {
  return error ? "border-coral-600" : "border-transparent hover:border-line";
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  return (
    <p
      id={id}
      className={clsx("text-coral-700 mt-2 px-5 text-sm", !error && "sr-only")}
      aria-live="polite"
    >
      {error ?? ""}
    </p>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
};

export const TextField = forwardRef<HTMLInputElement, InputProps>(function TextField(
  { label, error, hint, optional, className, id, ...rest },
  ref,
) {
  const auto = useId();
  const fid = id ?? auto;
  const errId = `${fid}-error`;
  const hintId = hint ? `${fid}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={fid} className="mb-2 block px-1 text-sm font-semibold">
        {label}
        {optional ? (
          <span className="text-ink-soft font-normal"> (optional)</span>
        ) : (
          <span aria-hidden="true" className="text-coral-600">
            {" "}
            *
          </span>
        )}
      </label>
      <input
        ref={ref}
        id={fid}
        aria-invalid={error ? true : undefined}
        aria-describedby={clsx(hintId, errId)}
        aria-required={optional ? undefined : true}
        className={clsx(control, controlState(error))}
        {...rest}
      />
      {hint && (
        <p id={hintId} className="text-ink-soft mt-2 px-5 text-xs">
          {hint}
        </p>
      )}
      <FieldError id={errId} error={error} />
    </div>
  );
});

type AreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  error?: string;
  hint?: string;
};

export const TextAreaField = forwardRef<HTMLTextAreaElement, AreaProps>(function TextAreaField(
  { label, error, hint, className, id, ...rest },
  ref,
) {
  const auto = useId();
  const fid = id ?? auto;
  const errId = `${fid}-error`;
  const hintId = hint ? `${fid}-hint` : undefined;
  return (
    <div className={className}>
      <label htmlFor={fid} className="mb-2 block px-1 text-sm font-semibold">
        {label}
        <span aria-hidden="true" className="text-coral-600">
          {" "}
          *
        </span>
      </label>
      <textarea
        ref={ref}
        id={fid}
        aria-invalid={error ? true : undefined}
        aria-describedby={clsx(hintId, errId)}
        aria-required
        className={clsx(control, controlState(error), "min-h-40 resize-y rounded-2xl")}
        {...rest}
      />
      {hint && (
        <p id={hintId} className="text-ink-soft mt-2 px-5 text-xs">
          {hint}
        </p>
      )}
      <FieldError id={errId} error={error} />
    </div>
  );
});

/** Radio group styled as chips ("how did you hear", partner interest). */
export function ChipGroup({
  legend,
  name,
  options,
  error,
  optional,
  register,
  defaultValue,
  className,
}: {
  legend: string;
  name: string;
  options: readonly { value: string; label: string }[];
  error?: string;
  optional?: boolean;
  register: (name: string) => Record<string, unknown>;
  defaultValue?: string;
  className?: string;
}) {
  const gid = useId();
  const errId = `${gid}-error`;
  return (
    <fieldset
      className={className}
      aria-describedby={errId}
      aria-invalid={error ? true : undefined}
      aria-required={optional ? undefined : true}
    >
      <legend className="mb-3 px-1 text-sm font-semibold">
        {legend}
        {optional ? (
          <span className="text-ink-soft font-normal"> (optional)</span>
        ) : (
          <span aria-hidden="true" className="text-coral-600">
            {" "}
            *
          </span>
        )}
      </legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <label key={o.value} className="relative cursor-pointer">
            <input
              type="radio"
              value={o.value}
              defaultChecked={defaultValue === o.value}
              className="peer sr-only"
              {...register(name)}
            />
            <span
              className={clsx(
                "inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                "border-line hover:border-ink/40 bg-white/60",
                "peer-checked:text-cream peer-checked:border-teal-950 peer-checked:bg-teal-950",
                "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal-700",
                error && "border-coral-600",
              )}
            >
              {o.label}
            </span>
          </label>
        ))}
      </div>
      <FieldError id={errId} error={error} />
    </fieldset>
  );
}

export const ConsentField = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { error?: string; children: React.ReactNode }
>(function ConsentField({ error, children, id, ...rest }, ref) {
  const auto = useId();
  const fid = id ?? auto;
  const errId = `${fid}-error`;
  return (
    <div>
      <div className="flex items-start gap-3 px-1">
        <input
          ref={ref}
          id={fid}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={errId}
          aria-required
          className="accent-coral-600 mt-0.5 size-5 shrink-0 cursor-pointer"
          {...rest}
        />
        <label htmlFor={fid} className="text-ink-soft cursor-pointer text-sm leading-relaxed">
          {children}
        </label>
      </div>
      <FieldError id={errId} error={error} />
    </div>
  );
});

/** Invisible to people, tempting to bots (PRD AC20.1). */
export function Honeypot({ name }: { name: string }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name={name} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function SubmitButton({
  pending,
  children,
}: {
  pending: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className="bg-coral-600 hover:bg-coral-700 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full px-8 py-4 text-base font-semibold text-white transition-colors disabled:cursor-wait disabled:opacity-70"
    >
      {pending ? (
        <>
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none"
          />
          Sending…
        </>
      ) : (
        <>
          {children}
          <span aria-hidden="true">→</span>
        </>
      )}
    </button>
  );
}

/** Shown when JavaScript is off (PRD section 13). */
export function NoScriptNote({ whatsappUrl }: { whatsappUrl: string }) {
  return (
    <noscript>
      <p className="bg-cream-deep rounded-2xl p-5 text-sm">
        Please enable JavaScript to send this form, or{" "}
        <a href={whatsappUrl} className="text-coral-700 font-semibold underline">
          message us on WhatsApp
        </a>
        .
      </p>
    </noscript>
  );
}

export function FormErrorBanner({
  message,
  whatsappUrl,
}: {
  message?: string;
  whatsappUrl: string;
}) {
  if (!message) return null;
  return (
    <div role="alert" className="border-coral-600 bg-coral-600/5 rounded-2xl border p-5 text-sm">
      <p className="text-ink font-semibold">{message}</p>
      <p className="text-ink-soft mt-1">
        Your answers are still here.{" "}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-coral-700 font-semibold underline"
        >
          Open WhatsApp
        </a>
      </p>
    </div>
  );
}
