"use client";

import { startTransition, useActionState, useEffect } from "react";
import { useForm, type FieldValues, type Resolver } from "react-hook-form";
import type { FormResult } from "@/lib/forms/schemas";

const OFFLINE = "You seem to be offline. Try again when you're back.";
const FAILED = "We couldn't send that. Please try again, or message us on WhatsApp.";

/**
 * React Hook Form for instant inline validation, then the server action, which
 * validates again with the same Zod schema.
 */
export function useServerForm<T extends FieldValues>(opts: {
  action: (prev: FormResult, fd: FormData) => Promise<FormResult>;
  resolver: Resolver<T>;
  defaultValues?: Partial<T>;
}) {
  // Wrap the server action so a dropped connection shows a friendly message
  // with the visitor's answers kept, instead of the error page (PRD AC11.9).
  const { action } = opts;
  const safeAction = async (prev: FormResult, fd: FormData): Promise<FormResult> => {
    const values = Object.fromEntries(
      [...fd.entries()].filter((e): e is [string, string] => typeof e[1] === "string"),
    );
    if (!navigator.onLine) return { status: "error", formError: OFFLINE, values };
    try {
      return await action(prev, fd);
    } catch {
      return { status: "error", formError: navigator.onLine ? FAILED : OFFLINE, values };
    }
  };
  const [state, formAction, pending] = useActionState(safeAction, {
    status: "idle",
  } as FormResult);
  const form = useForm<T>({
    resolver: opts.resolver,
    mode: "onTouched",
    shouldFocusError: true,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    defaultValues: opts.defaultValues as any,
  });

  // Server-side field errors (rare: only if the browser check was bypassed).
  const { setError, setFocus } = form;
  useEffect(() => {
    if (state.status !== "error" || !state.fieldErrors) return;
    const keys = Object.keys(state.fieldErrors);
    for (const k of keys) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setError(k as any, { type: "server", message: state.fieldErrors[k] });
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (keys[0]) setFocus(keys[0] as any);
  }, [state, setError, setFocus]);

  const onSubmit = form.handleSubmit((_data, e) => {
    const el = e?.target;
    if (!(el instanceof HTMLFormElement)) return;
    const fd = new FormData(el);
    startTransition(() => formAction(fd));
  });

  return { form, state, pending, formAction, onSubmit };
}
