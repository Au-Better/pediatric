// The contact form at /contact: what it needs from Cloudflare, how it checks a message, and how it
// sends one to Jake's inbox.
//
// HOW IT KEEPS JAKE'S ADDRESS PRIVATE
// Visitors never see an address. The page sends each message by email, from an address on
// aubetter.org (CONTACT_FROM_ADDRESS below) to Jake's inbox, through Cloudflare's Email Sending.
// On Cloudflare's free Workers plan, Email Sending can only send to addresses verified in the
// Cloudflare account, which is exactly what this needs. Jake's inbox address is a Cloudflare
// SECRET (CONTACT_TO), never written in this repository, because the repository is public.
// The visitor's own address goes in the email's Reply-To, so pressing Reply answers them. A reply
// sent that way comes from whatever address Jake sends it from.
//
// WHAT IT KEEPS
// Nothing. Messages are not saved on the site or in its database, and the page never writes a
// message's words or the sender's address to the logs (only an error's code, if sending fails).
//
// WHEN IT IS SWITCHED ON
// The page, and the "Contact" link in the footer, only appear once all of these are set in
// Cloudflare (Workers & Pages → pediatric → Settings → Variables and Secrets, each as a Secret):
//   CONTACT_TO            the inbox messages go to (verified in Email Service → Destination addresses)
//   TURNSTILE_SITE_KEY    the public key of the Turnstile widget for aubetter.org
//   TURNSTILE_SECRET_KEY  that widget's secret key
// and the CONTACT_EMAIL binding (wrangler.jsonc) is present, which it is on every deploy. Until
// then /contact is "Page not found" and the footer has no link, so this code can go live early
// without showing a form that can't send. Secrets, unlike plain variables, are kept when the site
// is deployed again.
//
// SPAM
// Cloudflare Turnstile checks each visitor is a person, usually without asking them to do
// anything. There is also a hidden "website" field that people never see or fill in; a form sent
// with it filled in is treated as spam and quietly dropped.

import { env } from "cloudflare:workers";

/** The address messages are sent from. It only needs to be on aubetter.org; it has no inbox. */
export const CONTACT_FROM_ADDRESS = "contact-form@aubetter.org";

export const CONTACT_PATH = "/contact";

/** What a message is about, as the form offers it. The value is what the email's subject says. */
export const TOPICS = [
  { value: "correction", label: "A correction", subject: "A correction" },
  {
    value: "site",
    label: "A question about the site",
    subject: "A question about the site",
  },
  { value: "other", label: "Something else", subject: "Something else" },
] as const;

export type TopicValue = (typeof TOPICS)[number]["value"];

/** Longest allowed answers, so nobody can send a book through the form. */
export const LIMITS = { name: 100, email: 254, message: 5000 } as const;

/** Shortest message worth sending. */
export const MIN_MESSAGE = 10;

/** The few pieces of Cloudflare's Email Sending binding this page uses. */
interface SendEmailBinding {
  send(message: {
    to: string;
    from: { email: string; name: string };
    replyTo?: string;
    subject: string;
    text: string;
  }): Promise<{ messageId: string }>;
}

export interface ContactSettings {
  sender: SendEmailBinding;
  to: string;
  siteKey: string;
  secretKey: string;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/** Everything the form needs, or null while any of it is missing (the form is then switched off). */
export function contactSettings(): ContactSettings | null {
  const sender = env.CONTACT_EMAIL as SendEmailBinding | undefined;
  const to = text(env.CONTACT_TO);
  const siteKey = text(env.TURNSTILE_SITE_KEY);
  const secretKey = text(env.TURNSTILE_SECRET_KEY);
  if (
    !sender ||
    typeof sender.send !== "function" ||
    !to ||
    !siteKey ||
    !secretKey
  )
    return null;
  return { sender, to, siteKey, secretKey };
}

/** Whether the contact form is switched on (see the top of this file). */
export function contactEnabled(): boolean {
  return contactSettings() !== null;
}

/** What a visitor typed, cleaned up. */
export interface ContactDraft {
  topic: TopicValue | "";
  name: string;
  email: string;
  message: string;
}

/** Which answers need fixing, with what to tell the visitor. */
export type ContactProblems = Partial<Record<keyof ContactDraft, string>>;

/** A plain check that an address looks like an email address. The real test is Jake's reply. */
const EMAIL_SHAPE = /^[^\s@<>()",;:\\[\]]+@[^\s@<>()",;:\\[\]]+\.[a-z]{2,}$/i;

/** Line breaks and other control characters, which have no place in a name or an address. */
const CONTROL = /[\u0000-\u001f\u007f]/g;

/** Reads the form, keeping what the visitor typed so a mistake doesn't lose their message. */
export function readDraft(form: FormData): ContactDraft {
  const topicValue = text(form.get("topic"));
  const topic = TOPICS.some((t) => t.value === topicValue)
    ? (topicValue as TopicValue)
    : "";
  return {
    topic,
    name: text(form.get("name")).replace(CONTROL, " ").slice(0, LIMITS.name),
    email: text(form.get("email")).replace(CONTROL, "").slice(0, LIMITS.email),
    // Keep line breaks in the message, but no other control characters.
    message: text(form.get("message"))
      .replace(/\r\n?/g, "\n")
      .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "")
      .slice(0, LIMITS.message),
  };
}

export function checkDraft(draft: ContactDraft): ContactProblems {
  const problems: ContactProblems = {};
  if (!draft.topic) problems.topic = "Choose what your message is about.";
  if (!draft.email)
    problems.email = "Add your email address so I can write back.";
  else if (!EMAIL_SHAPE.test(draft.email))
    problems.email =
      "That doesn't look like an email address. Check it for a typo.";
  if (draft.message.length < MIN_MESSAGE)
    problems.message = "Write a little more in your message.";
  return problems;
}

/** True when the hidden "website" field, which people never see, was filled in: a spam robot. */
export function looksLikeSpam(form: FormData): boolean {
  return text(form.get("website")) !== "";
}

/**
 * Asks Cloudflare Turnstile whether the visitor passed its check. The token is good once, for five
 * minutes. Also makes sure the check was done on this site, not copied from another.
 */
export async function passedTurnstile(
  form: FormData,
  secretKey: string,
  visitorIp: string | null,
  hostname: string,
): Promise<boolean> {
  const token = text(form.get("cf-turnstile-response"));
  if (!token || token.length > 2048) return false;
  const body = new FormData();
  body.append("secret", secretKey);
  body.append("response", token);
  if (visitorIp) body.append("remoteip", visitorIp);
  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body,
      },
    );
    if (!response.ok) return false;
    const result = (await response.json()) as {
      success?: boolean;
      hostname?: string;
    };
    if (result.success !== true) return false;
    // Previews and local testing run on other addresses; only insist on the hostname matching
    // when Turnstile reports one.
    return !result.hostname || result.hostname === hostname;
  } catch {
    return false;
  }
}

/** Sends one message to Jake's inbox. Throws if Cloudflare refuses it. */
export async function sendContactMessage(
  settings: ContactSettings,
  draft: ContactDraft,
  sentAt: string,
): Promise<void> {
  const topic = TOPICS.find((t) => t.value === draft.topic);
  const from = draft.name ? `${draft.name} <${draft.email}>` : draft.email;
  await settings.sender.send({
    to: settings.to,
    from: { email: CONTACT_FROM_ADDRESS, name: "Au Better contact form" },
    replyTo: draft.email,
    subject: `Au Better: ${topic?.subject ?? "A message"}`,
    text: [
      `From: ${from}`,
      `About: ${topic?.label ?? "Not chosen"}`,
      `Sent: ${sentAt}`,
      "",
      draft.message,
      "",
      "—",
      "Sent from the contact form at aubetter.org/contact. Pressing Reply answers the sender.",
      "Nothing from this form is saved on the site.",
    ].join("\n"),
  });
}
