import { NextResponse } from "next/server";
import { saveConsultation } from "@/lib/db";
import { sendConsultationEmails } from "@/lib/mailer";
import { consultationSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = consultationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide valid consultation details." },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ ok: true });
    }

    await saveConsultation(parsed.data);
    await sendConsultationEmails(parsed.data);

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("consultation_submit_failed", error);
    return NextResponse.json(
      { error: "Unable to submit consultation request." },
      { status: 500 }
    );
  }
}
