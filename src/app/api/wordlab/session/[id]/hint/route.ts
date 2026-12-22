import { NextResponse } from "next/server";
import { z } from "zod";
import { isWordLabEnabled } from "@/modules/wordlab/config";
import { currentProfile } from "@/server/auth";
import { revealSessionHint } from "@/server/wordlab";

const hintSchema = z.object({
  exerciseId: z.string().min(1),
  level: z.union([z.literal(1), z.literal(2), z.literal(3)]),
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
  const parsed = hintSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz ipucu isteği." }, { status: 400 });
  }
  const result = await revealSessionHint(profile.id, id, parsed.data.exerciseId, parsed.data.level);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 404 });
  }
  return NextResponse.json(result);
}
