import { NextResponse } from "next/server";
import { saveCareerApplication } from "@/lib/db";
import { sendCareerEmail } from "@/lib/mailer";
import { careerSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const resume = formData.get("resume");
    const file = resume instanceof File ? resume : null;

    const parsed = careerSchema.safeParse({
      name: formData.get("name"),
      mobile: formData.get("mobile"),
      city: formData.get("city"),
      experience: formData.get("experience"),
      resumeName: file?.name,
      resumeSize: file?.size,
      resumeType: file?.type
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide valid career application details." },
        { status: 400 }
      );
    }

    await saveCareerApplication(parsed.data);
    await sendCareerEmail(parsed.data);

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("career_submit_failed", error);
    return NextResponse.json(
      { error: "Unable to submit career application." },
      { status: 500 }
    );
  }
}
