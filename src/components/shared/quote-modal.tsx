"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { X } from "lucide-react";
import { StoneButton } from "@/components/shared/stone-button";
import { business } from "@/data/business";

interface QuoteContextValue {
  openQuote: (product?: string) => void;
}

const QuoteContext = createContext<QuoteContextValue>({ openQuote: () => {} });

export function useQuote() {
  return useContext(QuoteContext);
}

type FormState = "idle" | "submitting" | "success" | "error";

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const openQuote = useCallback((prefill?: string) => {
    setProduct(prefill ?? "");
    setFormState("idle");
    setErrorMessage("");
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstFieldRef.current?.focus(), 120);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("botcheck") ?? "")) {
      setFormState("success");
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const stone = String(data.get("product") ?? "").trim();
    const quantity = String(data.get("quantity") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !city || !stone || !quantity || !message) {
      setErrorMessage("Please fill in all required fields.");
      setFormState("error");
      return;
    }

    if (!business.whatsapp) {
      setErrorMessage("WhatsApp number is not configured.");
      setFormState("error");
      return;
    }

    const lines = [
      `Hello ${business.legalName},`,
      "",
      "I would like to request a quote from website:",
      `Name: ${name}`,
      `City: ${city}`,
      `Stone: ${stone}`,
      `Quantity: ${quantity}`,
      `Requirement: ${message}`,
    ];

    const url = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setFormState("success");
    form.reset();
  }

  return (
    <QuoteContext.Provider value={{ openQuote }}>
      {children}
      {open && (
        <div
          className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Request a quote"
        >
          <button
            aria-label="Close quote dialog"
            className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm animate-in fade-in duration-300 cursor-default"
            onClick={close}
            tabIndex={-1}
          />
          <div
            ref={dialogRef}
            className="relative w-full max-w-lg bg-offwhite shadow-2xl animate-in slide-in-from-bottom-8 sm:slide-in-from-bottom-4 fade-in duration-400 max-h-[92vh] overflow-y-auto scroll-area"
          >
            <div className="flex items-start justify-between border-b border-line px-6 py-5 sm:px-8">
              <div>
                <p className="eyebrow">Request a Quote</p>
                <h2 className="display-2 mt-1 text-2xl">
                  Tell us about <span className="serif-accent normal-case font-medium">your space</span>
                </h2>
              </div>
              <button
                onClick={close}
                aria-label="Close"
                className="mt-1 rounded-full p-2 text-stonegray transition-colors hover:bg-ivory hover:text-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {formState === "success" ? (
              <div className="px-6 py-12 text-center sm:px-8">
                <p className="display-2 text-3xl text-charcoal">ENQUIRY RECEIVED</p>
                <p className="mt-3 text-stonegray">
                  Thank you. Your enquiry has been received successfully.
                  <br />
                  We&apos;ll get back to you shortly.
                </p>
                <StoneButton variant="outline" className="mt-8" onClick={close}>
                  Continue Exploring
                </StoneButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="px-6 py-6 sm:px-8">
                {product && (
                  <div className="mb-5 border border-line bg-ivory px-4 py-3">
                    <p className="eyebrow">Stone of interest</p>
                    <p className="mt-1 font-semibold text-charcoal">{product}</p>
                  </div>
                )}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-1">
                    <label htmlFor="q-name" className="eyebrow mb-1.5 block">
                      Name *
                    </label>
                    <input
                      ref={firstFieldRef}
                      id="q-name"
                      name="name"
                      required
                      autoComplete="name"
                      className="h-11 w-full border border-input bg-white px-3 text-sm outline-none transition-colors focus:border-bronze"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="q-city" className="eyebrow mb-1.5 block">
                      City *
                    </label>
                    <input
                      id="q-city"
                      name="city"
                      required
                      type="text"
                      autoComplete="address-level2"
                      className="h-11 w-full border border-input bg-white px-3 text-sm outline-none transition-colors focus:border-bronze"
                      placeholder="Your city"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="q-product" className="eyebrow mb-1.5 block">
                      Stone / Product *
                    </label>
                    <input
                      id="q-product"
                      name="product"
                      required
                      defaultValue={product}
                      className="h-11 w-full border border-input bg-white px-3 text-sm outline-none transition-colors focus:border-bronze"
                      placeholder="e.g. Black Galaxy"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="q-quantity" className="eyebrow mb-1.5 block">
                      Quantity (sq. ft.) *
                    </label>
                    <input
                      id="q-quantity"
                      name="quantity"
                      required
                      type="text"
                      className="h-11 w-full border border-input bg-white px-3 text-sm outline-none transition-colors focus:border-bronze"
                      placeholder="e.g. 500 sq. ft."
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="q-message" className="eyebrow mb-1.5 block">
                      Requirement *
                    </label>
                    <textarea
                      id="q-message"
                      name="message"
                      required
                      rows={3}
                      className="w-full border border-input bg-white px-3 py-2.5 text-sm outline-none transition-colors focus:border-bronze"
                      placeholder="Quantity, application, finish…"
                    />
                  </div>
                </div>
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: "none" }}
                  tabIndex={-1}
                  aria-hidden="true"
                />
                {formState === "error" && (
                  <p role="alert" className="mt-4 text-sm text-destructive">
                    {errorMessage}
                  </p>
                )}
                <StoneButton
                  type="submit"
                  withArrow
                  className="mt-6 w-full"
                  size="lg"
                >
                  Continue on WhatsApp
                </StoneButton>
                <p className="mt-3 text-center text-xs text-stonegray">
                  We reply to enquiries during showroom hours in {business.region},{" "}
                  {business.state}.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </QuoteContext.Provider>
  );
}
