"use server";

import { contactSchema } from "@/lib/schemas";
import { ContactFormState } from "@/types";

export async function submitContact(
  formData: FormData
): Promise<ContactFormState> {
  const raw = {
    name: formData.get("name"),
    company: formData.get("company"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    subject: formData.get("subject"),
    message: formData.get("message"),
  };

  const result = contactSchema.safeParse(raw);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors as Record<string, string[]>,
      message: "Please fix the errors below.",
    };
  }

  // In production, integrate with email service (Resend, SendGrid, etc.)
  // For now, log the submission
  console.log("Contact form submission:", result.data);

  return {
    success: true,
    message: "Thank you for your inquiry. We will be in touch shortly.",
  };
}
