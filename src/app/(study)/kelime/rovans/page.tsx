import { notFound, redirect } from "next/navigation";
import { WordLabWorkoutPlayer } from "@/components/wordlab/workout-player";
import { isWordLabEnabled } from "@/modules/wordlab/config";
import { currentProfile } from "@/server/auth";
import { startOrResumeWordLabSession } from "@/server/wordlab";

export const metadata = { title: "WordLab Rövanş Turu" };

export default async function WordLabRevengePage() {
  if (!isWordLabEnabled()) notFound();
  const profile = await currentProfile();
  if (!profile) redirect("/giris");
  const session = await startOrResumeWordLabSession(profile.id, "revenge");
  return <WordLabWorkoutPlayer initialSession={session} />;
}
