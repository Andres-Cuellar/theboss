/**
 * Puppy application form.
 * Submits a flat JSON payload to the kennel's automation webhook.
 */

export const APPLICATION_WEBHOOK_URL =
  "https://ai.glumpstudio.com/webhook-test/f8574046-6496-4026-96ab-9b66ff0a317a";

export const APPLICATION_SOURCE = "website_application";

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export const REFERRAL_OPTIONS = [
  "Facebook",
  "Instagram",
  "TikTok",
  "YouTube",
  "Twitter / X",
  "Snapchat",
  "Pinterest",
  "LinkedIn",
  "WhatsApp",
  "Reddit",
  "Google Search",
  "Friend or Family",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "$7500",
  "$8000",
  "$8500",
  "$9000",
  "$9500",
  "$10000",
  "$11000",
  "$12000",
  "$13000",
  "$14000",
  "$15000",
  "$16000",
  "$17000",
  "$18000",
  "$19000",
  "$20000",
] as const;

export const PUPPY_OPTIONS = [
  "Pink",
  "Red",
  "Blue Merle",
  "Black Merle",
  "Black And Tan Merle",
  "Lilac Merle",
  "Solid Color",
  "Not sure yet — open to options",
] as const;

export type Gender = "Male" | "Female" | "No preference";

export interface ApplicationValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  cityState: string;
  timeline: string;
  gender: Gender;
  heardFrom: string;
  budget: string;
  puppy: string;
  message: string;
}

export interface ApplicationPayloadInput {
  values: ApplicationValues;
  pageUrl: string;
  submittedAt: string;
  utm: Partial<Record<(typeof UTM_KEYS)[number], string>>;
}

/** Flat payload — easy to map to Google Sheets, email or WhatsApp steps. */
export function buildApplicationPayload({
  values,
  pageUrl,
  submittedAt,
  utm,
}: ApplicationPayloadInput) {
  return {
    form: "puppy_application",
    source: APPLICATION_SOURCE,
    first_name: values.firstName.trim(),
    last_name: values.lastName.trim(),
    full_name: `${values.firstName.trim()} ${values.lastName.trim()}`.trim(),
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim(),
    city_state: values.cityState.trim(),
    timeline: values.timeline,
    gender: values.gender,
    heard_from: values.heardFrom,
    budget: values.budget,
    puppy_interest: values.puppy,
    message: values.message.trim(),
    page_url: pageUrl,
    submitted_at: submittedAt,
    utm_source: utm.utm_source ?? "",
    utm_medium: utm.utm_medium ?? "",
    utm_campaign: utm.utm_campaign ?? "",
    utm_content: utm.utm_content ?? "",
    utm_term: utm.utm_term ?? "",
  };
}

export type ApplicationPayload = ReturnType<typeof buildApplicationPayload>;
