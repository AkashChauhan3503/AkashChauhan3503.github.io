"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/constants/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const f = contactContent.form;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (values.company) {
      // Honeypot tripped.
      setStatus("success");
      reset();
      return;
    }

    setStatus("submitting");

    if (!siteConfig.formspreeEndpoint) {
      const subject = encodeURIComponent(
        values.subject || `New enquiry from ${values.name}`
      );
      const body = encodeURIComponent(
        `${values.message}\n\n— ${values.name}\n${values.email}`
      );
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      reset();
      return;
    }

    try {
      const res = await fetch(siteConfig.formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex min-h-[20rem] flex-col items-center justify-center rounded-2xl border border-border bg-surface p-8 text-center">
        <div className="grid h-11 w-11 place-items-center rounded-full border border-border bg-background text-accent">
          <Check className="h-5 w-5" />
        </div>
        <h3 className="mt-4 text-base font-semibold text-foreground">
          {f.successTitle}
        </h3>
        <p className="mt-2 max-w-sm text-sm text-muted">{f.successBody}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 font-mono text-xs text-muted underline-offset-4 hover:text-foreground hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input
            type="text"
            autoComplete="name"
            placeholder={f.namePlaceholder}
            aria-invalid={!!errors.name}
            className={inputClass(!!errors.name)}
            {...register("name")}
          />
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            placeholder={f.emailPlaceholder}
            aria-invalid={!!errors.email}
            className={inputClass(!!errors.email)}
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="Subject" optional error={errors.subject?.message}>
        <input
          type="text"
          placeholder={f.subjectPlaceholder}
          aria-invalid={!!errors.subject}
          className={inputClass(!!errors.subject)}
          {...register("subject")}
        />
      </Field>

      <Field label="Message" error={errors.message?.message}>
        <textarea
          rows={5}
          placeholder={f.messagePlaceholder}
          aria-invalid={!!errors.message}
          className={cn(inputClass(!!errors.message), "resize-none")}
          {...register("message")}
        />
      </Field>

      {/* Honeypot */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {f.submittingLabel}
            </>
          ) : (
            <>
              {f.submitLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        <AnimatePresence>
          {status === "error" && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm text-red-500 dark:text-red-400"
            >
              {f.errorBody}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function Field({
  label,
  optional,
  error,
  children,
}: {
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 font-mono text-xs text-muted">
        {label}
        {optional && <span className="text-muted-2">(optional)</span>}
      </span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 block text-xs text-red-500 dark:text-red-400"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-2 transition-colors focus:outline-none focus:ring-2 focus:ring-ring/40",
    hasError
      ? "border-red-400 dark:border-red-500/60"
      : "border-border focus:border-border-strong"
  );
}
