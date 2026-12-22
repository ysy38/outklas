import { NextResponse } from "next/server";
import { z } from "zod";
import { isWordLabEnabled } from "@/modules/wordlab/config";
import { currentProfile } from "@/server/auth";
import { submitSessionAnswer } from "@/server/wordlab";

const submitSchema = z.object({
  exerciseId: z.string().min(1),
  submittedResponse: z.string().min(1).max(200),
  durationMs: z.number().int().min(0).max(600_000).default(0),
  idempotencyKey: z.string().min(6).max(160),
});

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!isWordLabEnabled()) {
    return NextResponse.json({ error: "WordLab is disabled." }, { status: 404 });
  }
  const profile = await currentProfile();
  if (!profile) {
    return NextResponse.json({ error: "Oturum açman gerekiyor." }, { status: 401 });
  }
  const { id } = await context.params;
  const raw = await request.json().catch(() => null);
  const parsed = submitSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz cevap gönderimi." }, { status: 400 });
  }
  const result = await submitSessionAnswer({
    profileId: profile.id,
    sessionId: id,
    exerciseId: parsed.data.exerciseId,
    submittedResponse: parsed.data.submittedResponse,
    durationMs: parsed.data.durationMs,
    idempotencyKey: parsed.data.idempotencyKey,
  });
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: 404 });
  }
  return NextResponse.json(result);
}
