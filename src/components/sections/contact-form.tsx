"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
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
    // Honeypot tripped — silently pretend success.
    if (values.company) {
      setStatus("success");
      reset();
      return;
    }

    setStatus("submitting");

    // If no Formspree endpoint is configured, fall back to a mailto: link
    // so the form is never a dead end.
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
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
        }),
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
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex min-h-[22rem] flex-col items-center justify-center rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.04] p-8 text-center"
      >
        <div className="grid h-14 w-14 place-items-center rounded-full bg-emerald-400/15 text-emerald-400">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 text-lg font-semibold text-foreground">
          {f.successTitle}
        </h3>
        <p className="mt-2 max-w-sm text-sm text-muted">{f.successBody}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-accent-cyan hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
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

      {/* Honeypot field — visually hidden, off the tab order. */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
        </label>
      </div>

      <div className="flex items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group relative inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[linear-gradient(110deg,#3b82f6,#8b5cf6_55%,#22d3ee)] bg-[length:180%_100%] px-7 text-sm font-medium text-white shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-[position:100%_0] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {f.submittingLabel}
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              {f.submitLabel}
            </>
          )}
        </button>

        <AnimatePresence>
          {status === "error" && (
            <motion.p
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-1.5 text-sm text-red-400"
            >
              <AlertCircle className="h-4 w-4" />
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
      <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-foreground/90">
        {label}
        {optional && <span className="text-xs text-muted">(optional)</span>}
      </span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 block text-xs text-red-400"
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
    "w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-foreground placeholder:text-muted/60 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent-purple/50",
    hasError
      ? "border-red-400/50"
      : "border-white/[0.08] focus:border-accent-purple/40"
  );
}
