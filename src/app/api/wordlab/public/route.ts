import { NextResponse } from "next/server";
import { z } from "zod";
import { isWordLabEnabled } from "@/modules/wordlab/config";
import { getPublicPracticeItems, gradePublicPractice, revealPublicHint } from "@/server/wordlab";

const actionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("hint"),
    exerciseId: z.string().min(1),
    level: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  }),
  z.object({
    action: z.literal("submit"),
    exerciseId: z.string().min(1),
    submittedOptionId: z.string().min(1),
    hintsUsed: z.number().int().min(0).max(3).default(0),
  }),
]);

export async function GET() {
  if (!isWordLabEnabled()) {
    return NextResponse.json({ error: "WordLab is disabled." }, { status: 404 });
  }
  const items = await getPublicPracticeItems();
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  if (!isWordLabEnabled()) {
    return NextResponse.json({ error: "WordLab is disabled." }, { status: 404 });
  }
  const body = await request.json().catch(() => null);
  const parsed = actionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }
  if (parsed.data.action === "hint") {
    const result = await revealPublicHint(parsed.data.exerciseId, parsed.data.level);
    if (!result) return NextResponse.json({ error: "Alıştırma bulunamadı." }, { status: 404 });
    return NextResponse.json(result);
  }
  const feedback = await gradePublicPractice(
    parsed.data.exerciseId,
    parsed.data.submittedOptionId,
    parsed.data.hintsUsed,
  );
  if (!feedback) return NextResponse.json({ error: "Alıştırma bulunamadı." }, { status: 404 });
  return NextResponse.json({ feedback });
}
