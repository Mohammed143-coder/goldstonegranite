"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { StoneButton } from "@/components/shared/stone-button";
import { submitEnquiry } from "@/lib/web3forms";
import { cn } from "@/lib/utils";

interface EnquiryFormProps {
  /** Prefilled from the /contact?product= search param (passed by the server page). */
  initialProduct?: string;
}

type Status = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  phone?: string;
  email?: string;
}

const APPLICATIONS = [
  "Kitchen",
  "Flooring",
  "Staircase",
  "Wall Cladding",
  "Vanity",
  "Commercial Interiors",
  "Exterior",
] as const;

/* Deterministic particle burst for the success state (14 paper rectangles). */
const BURST_PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + 0.35;
  const distance = 64 + ((i * 29) % 46);
  return {
    id: i,
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance - 8),
    rotate: (i % 2 === 0 ? 1 : -1) * (140 + ((i * 47) % 160)),
    delay: (i % 4) * 55,
    color: ["bg-bronze", "bg-sand", "bg-charcoal"][i % 3],
  };
});

const BURST_CSS = `
@keyframes ps-burst {
  0% { transform: translate(-50%, -50%) translate(0, 0) rotate(0deg) scale(0.5); opacity: 0; }
  15% { opacity: 1; }
  100% { transform: translate(-50%, -50%) translate(var(--px), var(--py)) rotate(var(--pr)) scale(1); opacity: 0; }
}
.ps-particle {
  animation: ps-burst 1.6s cubic-bezier(0.16, 0.84, 0.44, 1) both;
}
@media (prefers-reduced-motion: reduce) {
  .ps-particle { animation: none; opacity: 0; }
}`;

const inputClass =
  "h-11 w-full border border-input bg-white px-3 text-sm text-charcoal outline-none transition-colors placeholder:text-stonegray/60 focus:border-bronze";

function FieldLabel({
  htmlFor,
  children,
  optional = false,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="eyebrow mb-1.5 block">
      {children}
      {optional && <span className="normal-case"> (optional)</span>}
    </label>
  );
}

export function EnquiryForm({ initialProduct = "" }: EnquiryFormProps) {
  const searchParams = useSearchParams();
  const productFromUrl = searchParams.get("product") ?? initialProduct;
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    product: productFromUrl,
    quantity: "",
    application: "",
    location: "",
    message: "",
  });
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  function setField(field: keyof typeof values, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => {
      if (!(field in e)) return e;
      const next = { ...e };
      delete next[field as keyof FieldErrors];
      return next;
    });
  }

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    const digits = values.phone.replace(/\D/g, "");
    if (!digits) next.phone = "Please enter your phone number.";
    else if (digits.length < 7)
      next.phone = "Please enter a valid phone number (at least 7 digits).";
    const email = values.email.trim();
    if (email && !/^\S+@\S+\.\S+$/.test(email))
      next.email = "Please enter a valid email address.";
    return next;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setStatus("submitting");
    setServerError("");
    const result = await submitEnquiry({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      product: values.product.trim(),
      quantity: values.quantity.trim(),
      application: values.application,
      location: values.location.trim(),
      message: values.message.trim(),
      honeypot: botcheck ? "caught" : "",
    });
    if (result.ok) {
      setStatus("success");
    } else {
      setServerError(result.message);
      setStatus("error");
    }
  }

  function reset() {
    setValues({
      name: "",
      phone: "",
      email: "",
      product: "",
      quantity: "",
      application: "",
      location: "",
      message: "",
    });
    setErrors({});
    setStatus("idle");
    setServerError("");
  }

  if (status === "success") {
    return (
      <div
        className="relative flex min-h-[26rem] flex-col items-center justify-center px-2 py-10 text-center"
        aria-live="polite"
      >
        <style>{BURST_CSS}</style>
        <div className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-5 h-0 w-0 overflow-visible"
          >
            {BURST_PARTICLES.map((p) => (
              <span
                key={p.id}
                className={cn("ps-particle absolute h-2 w-1.5", p.color)}
                style={
                  {
                    "--px": `${p.x}px`,
                    "--py": `${p.y}px`,
                    "--pr": `${p.rotate}deg`,
                    animationDelay: `${p.delay}ms`,
                  } as React.CSSProperties
                }
              />
            ))}
          </span>
          <p className="display-2 text-3xl text-charcoal">Enquiry Received</p>
          <p className="serif-accent mt-2 text-2xl text-bronze">Thank you.</p>
        </div>
        <p className="mt-5 max-w-sm text-sm leading-relaxed text-stonegray">
          Your enquiry has been received successfully. We&apos;ll get back to
          you shortly.
        </p>
        <StoneButton variant="outline" size="sm" className="mt-8" onClick={reset}>
          Send Another Enquiry
        </StoneButton>
      </div>
    );
  }

  return (
    <div>
      <p className="eyebrow">Enquiry Form</p>
      <h2 className="display-2 mt-2 text-2xl text-charcoal">
        Tell us what you&apos;re{" "}
        <span className="serif-accent font-medium normal-case">building.</span>
      </h2>

      <form onSubmit={handleSubmit} noValidate className="mt-8">
        <div className="grid gap-5 sm:grid-cols-2">
          {/* Name */}
          <div>
            <FieldLabel htmlFor="ef-name">Name *</FieldLabel>
            <input
              id="ef-name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => setField("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "ef-name-error" : undefined}
              placeholder="Your name"
              className={inputClass}
            />
            {errors.name && (
              <p id="ef-name-error" className="mt-1.5 text-xs text-destructive">
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <FieldLabel htmlFor="ef-phone">Phone *</FieldLabel>
            <input
              id="ef-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => setField("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "ef-phone-error" : undefined}
              placeholder="Your phone number"
              className={inputClass}
            />
            {errors.phone && (
              <p id="ef-phone-error" className="mt-1.5 text-xs text-destructive">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <FieldLabel htmlFor="ef-email" optional>
              Email
            </FieldLabel>
            <input
              id="ef-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => setField("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "ef-email-error" : undefined}
              placeholder="you@example.com"
              className={inputClass}
            />
            {errors.email && (
              <p id="ef-email-error" className="mt-1.5 text-xs text-destructive">
                {errors.email}
              </p>
            )}
          </div>

          {/* Product */}
          <div>
            <FieldLabel htmlFor="ef-product">Stone / Product</FieldLabel>
            <input
              id="ef-product"
              name="product"
              type="text"
              value={values.product}
              onChange={(e) => setField("product", e.target.value)}
              placeholder="e.g. Black Galaxy"
              className={inputClass}
            />
          </div>

          {/* Quantity */}
          <div>
            <FieldLabel htmlFor="ef-quantity">Quantity / Requirement</FieldLabel>
            <input
              id="ef-quantity"
              name="quantity"
              type="text"
              value={values.quantity}
              onChange={(e) => setField("quantity", e.target.value)}
              placeholder="sqft or pieces"
              className={inputClass}
            />
          </div>

          {/* Application */}
          <div>
            <FieldLabel htmlFor="ef-application">Application</FieldLabel>
            <div className="relative">
              <select
                id="ef-application"
                name="application"
                value={values.application}
                onChange={(e) => setField("application", e.target.value)}
                className={cn(inputClass, "appearance-none pr-9")}
              >
                <option value="">—</option>
                {APPLICATIONS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stonegray"
              />
            </div>
          </div>

          {/* Location */}
          <div className="sm:col-span-2">
            <FieldLabel htmlFor="ef-location">Location</FieldLabel>
            <input
              id="ef-location"
              name="location"
              type="text"
              value={values.location}
              onChange={(e) => setField("location", e.target.value)}
              placeholder="Your city / site location"
              className={inputClass}
            />
          </div>

          {/* Message */}
          <div className="sm:col-span-2">
            <FieldLabel htmlFor="ef-message" optional>
              Message
            </FieldLabel>
            <textarea
              id="ef-message"
              name="message"
              rows={4}
              value={values.message}
              onChange={(e) => setField("message", e.target.value)}
              placeholder="Tell us about your space, finish preferences, timeline…"
              className="w-full border border-input bg-white px-3 py-2.5 text-sm text-charcoal outline-none transition-colors placeholder:text-stonegray/60 focus:border-bronze"
            />
          </div>
        </div>

        {/* Honeypot — hidden from humans, catches bots */}
        <input
          type="checkbox"
          name="botcheck"
          checked={botcheck}
          onChange={(e) => setBotcheck(e.target.checked)}
          className="hidden"
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        {status === "error" && serverError && (
          <p role="alert" className="mt-5 text-sm text-destructive">
            {serverError}
          </p>
        )}

        <StoneButton
          type="submit"
          size="lg"
          withArrow
          className="mt-7 w-full"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Send Enquiry"}
        </StoneButton>
      </form>
    </div>
  );
}
