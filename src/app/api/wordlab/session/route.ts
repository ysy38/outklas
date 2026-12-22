import { NextResponse } from "next/server";
import { z } from "zod";
import { isWordLabEnabled } from "@/modules/wordlab/config";
import { currentProfile } from "@/server/auth";
import { startOrResumeWordLabSession } from "@/server/wordlab";

const bodySchema = z.object({
  mode: z.enum(["daily", "revenge"]).default("daily"),
});

export async function POST(request: Request) {
  if (!isWordLabEnabled()) {
    return NextResponse.json({ error: "WordLab is disabled." }, { status: 404 });
  }
  const profile = await currentProfile();
  if (!profile) {
    return NextResponse.json({ error: "Oturum açman gerekiyor." }, { status: 401 });
  }
  const raw = await request.json().catch(() => ({}));
  const parsed = bodySchema.safeParse(raw);
  const mode = parsed.success ? parsed.data.mode : "daily";
  const session = await startOrResumeWordLabSession(profile.id, mode);
  return NextResponse.json(session);
}
