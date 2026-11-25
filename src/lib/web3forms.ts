/**
 * Enquiry submission — Web3Forms.
 *
 * Production: set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env and submissions
 * go straight to Web3Forms from the client (their documented integration).
 *
 * Demo fallback: when no key is configured yet, submissions are validated
 * and accepted by the local /api/enquiry route so the full success UX can be
 * demonstrated. Success is ALWAYS shown only after a confirmed API response.
 */
export interface EnquiryPayload {
  name: string;
  phone: string;
  email?: string;
  product?: string;
  quantity?: string;
  application?: string;
  location?: string;
  message?: string;
  honeypot?: string;
}

export interface SubmitResult {
  ok: boolean;
  message: string;
}

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

export async function submitEnquiry(payload: EnquiryPayload): Promise<SubmitResult> {
  if (payload.honeypot) {
    // Silently accept bots without sending anything.
    return { ok: true, message: "Thank you." };
  }

  if (ACCESS_KEY) {
    try {
      const formData = new FormData();
      formData.append("access_key", ACCESS_KEY);
      formData.append("subject", "New Stone Enquiry — Goldstone Granites Website");
      formData.append("from_name", "Goldstone Granites Website");
      Object.entries(payload).forEach(([key, value]) => {
        if (value) formData.append(key, value);
      });
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.success) {
        return { ok: true, message: "Your enquiry has been received successfully." };
      }
      return {
        ok: false,
        message: data.message || "Something went wrong while sending your enquiry. Please try again.",
      };
    } catch {
      return {
        ok: false,
        message: "Network error — please check your connection and try again.",
      };
    }
  }

  // Demo fallback path (no key configured).
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.ok) {
      return { ok: true, message: "Your enquiry has been received successfully." };
    }
    return { ok: false, message: data.message || "Something went wrong. Please try again." };
  } catch {
    return { ok: false, message: "Network error — please check your connection and try again." };
  }
}
