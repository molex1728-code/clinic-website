import { CLINIC } from "@/lib/content";

/** UTF-8 safe base64 (Workers-safe: no Node globals). */
const toBase64 = (value) => {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
};

/** RFC 2047 encoded header so Amharic names and subjects arrive intact. */
const encodeHeader = (value) => `=?UTF-8?B?${toBase64(String(value))}?=`;

/**
 * Sends a notification to the clinic inbox through the connected Gmail account.
 * Server-only: reads the Gmail connector token, never exposed to the browser.
 */
export async function sendClinicNotification(base44, { subject, body }) {
  const { accessToken } = await base44.asServiceRole.connectors.getConnection("gmail");

  const mime = [
    `To: ${CLINIC.email}`,
    `Subject: ${encodeHeader(subject)}`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    toBase64(body),
  ].join("\r\n");

  const raw = toBase64(mime).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

  const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ raw }),
  });

  if (!response.ok) {
    throw new Error(`Gmail send failed (${response.status}): ${await response.text()}`);
  }

  return response.json();
}