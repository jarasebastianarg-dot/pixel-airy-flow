/**
 * Where the contact form sends its messages: a form in HubSpot, through its public address for
 * other websites. Neither of the two numbers is a secret.
 * https://developers.hubspot.com/docs/api-reference/legacy/marketing/forms/v3-legacy/submit-data-unauthenticated
 *
 * To turn it on: create a form in HubSpot with the fields First name, Email and Message, and set
 * VITE_HUBSPOT_PORTAL_ID and VITE_HUBSPOT_FORM_ID in Vercel. Until then the form writes the email
 * for the visitor to send.
 */
const PORTAL = import.meta.env.VITE_HUBSPOT_PORTAL_ID as string | undefined;
const FORM = import.meta.env.VITE_HUBSPOT_FORM_ID as string | undefined;

export const canSend = Boolean(PORTAL && FORM);

export type ContactMessage = { name: string; email: string; message: string };

/** Sends the message. It throws if HubSpot did not accept it, so the page never says "sent" by mistake. */
export async function sendMessage({ name, email, message }: ContactMessage): Promise<void> {
  const field = (id: string, value: string) => ({ objectTypeId: "0-1", name: id, value });
  const response = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL}/${FORM}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: [field("firstname", name), field("email", email), field("message", message)],
        context: { pageUri: window.location.href, pageName: document.title },
      }),
      signal: AbortSignal.timeout(12_000),
    },
  );
  if (!response.ok) throw new Error(`HubSpot answered ${response.status}`);
}
