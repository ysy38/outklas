import { NextResponse } from "next/server";
import { z } from "zod";
import { isWordLabEnabled } from "@/modules/wordlab/config";
import { currentProfile } from "@/server/auth";
import { updateEditorialWordPackStatus } from "@/server/wordlab";

const reviewSchema = z.object({
  senseId: z.string().min(1),
  status: z.enum(["staging", "published", "rejected"]),
  editorialNotes: z.string().max(1000).optional(),
});

export async function POST(request: Request) {
  if (!isWordLabEnabled()) {
    return NextResponse.json({ error: "WordLab is disabled." }, { status: 404 });
  }
  const profile = await currentProfile();
  if (!profile || profile.role !== "admin") {
    return NextResponse.json({ error: "Yönetici yetkisi gerekiyor." }, { status: 403 });
  }
  const raw = await request.json().catch(() => null);
  const parsed = reviewSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: "Geçersiz inceleme isteği." }, { status: 400 });
  }
  await updateEditorialWordPackStatus(
    parsed.data.senseId,
    parsed.data.status,
    profile.id,
    parsed.data.editorialNotes,
  );
  return NextResponse.json({ ok: true });
}
