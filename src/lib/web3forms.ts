/**
 * Enquiry submission — Web3Forms JSON API (used by /contact EnquiryForm).
 * Set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env to deliver enquiries to email.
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

const ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "c05d2ba7-ba48-4f06-abdd-eb60049bfae9";

export async function submitEnquiry(payload: EnquiryPayload): Promise<SubmitResult> {
  if (payload.honeypot) {
    return { ok: true, message: "Thank you." };
  }

  if (!ACCESS_KEY) {
    return {
      ok: false,
      message: "Email service is not configured yet. Please reach us on WhatsApp.",
    };
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: "New Stone Enquiry — GoldStone Granite From Website",
        from_name: "GoldStone Granite Website",
        name: payload.name,
        phone: payload.phone,
        ...(payload.email ? { email: payload.email } : {}),
        ...(payload.product ? { product: payload.product } : {}),
        ...(payload.quantity ? { quantity: payload.quantity } : {}),
        ...(payload.application ? { application: payload.application } : {}),
        ...(payload.location ? { location: payload.location } : {}),
        ...(payload.message ? { message: payload.message } : {}),
      }),
    });

    const result = await response.json();
    if (response.ok && result.success) {
      return { ok: true, message: "Your enquiry has been received successfully." };
    }
    return {
      ok: false,
      message: result.message || "Something went wrong while sending your enquiry. Please try again.",
    };
  } catch {
    return {
      ok: false,
      message: "Network error — please check your connection and try again.",
    };
  }
}
