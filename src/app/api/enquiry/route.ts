// Receives contact and project-brief submissions.
// TODO: send these by email (for example with Resend) once an inbox is chosen.
export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const name = typeof data.name === "string" ? data.name.trim() : "";
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: "Please add your name and a valid email." }, { status: 400 });
  }
  console.log("New enquiry", { ...data, receivedAt: new Date().toISOString() });
  return Response.json({ ok: true });
}
