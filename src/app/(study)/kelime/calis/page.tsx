import { notFound, redirect } from "next/navigation";
import { WordLabWorkoutPlayer } from "@/components/wordlab/workout-player";
import { isWordLabEnabled } from "@/modules/wordlab/config";
import { currentProfile } from "@/server/auth";
import { startOrResumeWordLabSession } from "@/server/wordlab";

export const metadata = { title: "WordLab Günlük Antrenman" };

export default async function WordLabDailyWorkoutPage() {
  if (!isWordLabEnabled()) notFound();
  const profile = await currentProfile();
  if (!profile) redirect("/giris");
  const session = await startOrResumeWordLabSession(profile.id, "daily");
  return <WordLabWorkoutPlayer initialSession={session} />;
}
