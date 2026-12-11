const RECIPIENT_EMAIL = "eng.sanjadulislamsun@gmail.com"
const RESEND_ENDPOINT = "https://api.resend.com/emails"

type ContactPayload = {
  name?: unknown
  email?: unknown
  subject?: unknown
  message?: unknown
  botcheck?: unknown
}

function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : ""
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
}

export default async function handler(request: Request) {
  if (request.method !== "POST") {
    return Response.json({ success: false, error: "Method not allowed." }, { status: 405 })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return Response.json(
      { success: false, error: "Email service is not configured." },
      { status: 503 },
    )
  }

  let payload: ContactPayload
  try {
    payload = (await request.json()) as ContactPayload
  } catch {
    return Response.json(
      { success: false, error: "Invalid request body." },
      { status: 400 },
    )
  }

  if (cleanText(payload.botcheck, 200)) {
    return Response.json({ success: true })
  }

  const name = cleanText(payload.name, 100)
  const email = cleanText(payload.email, 254).toLowerCase()
  const subject = cleanText(payload.subject, 160)
  const message = cleanText(payload.message, 5000)

  if (!name || !isValidEmail(email) || !subject || !message) {
    return Response.json(
      { success: false, error: "Please complete every field with valid details." },
      { status: 400 },
    )
  }

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeSubject = escapeHtml(subject)
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />")

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [RECIPIENT_EMAIL],
      reply_to: email,
      subject: `New portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#17111f">
          <h2 style="color:#6d28d9">New portfolio message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border:0;border-top:1px solid #e9d5ff" />
          <p>${safeMessage}</p>
        </div>
      `,
    }),
  })

  if (!response.ok) {
    const providerError = await response.text()
    console.error("Resend delivery failed", {
      status: response.status,
      response: providerError,
    })
    return Response.json(
      { success: false, error: "Message delivery failed. Please try again." },
      { status: 502 },
    )
  }

  return Response.json({ success: true })
}

export const config = {
  path: "/api/contact",
}
