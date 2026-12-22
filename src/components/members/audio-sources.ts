import type { CounselAudioId } from "@/lib/members-counsel";

export const AUDIO_SRC: Record<CounselAudioId, string> = {
  prosperity: "/audios/members/prayer-prosperity.mp3",
  family: "/audios/members/prayer-family.mp3",
  unity: "/audios/members/prayer-unity.mp3",
  morning: "/audios/members/prayer-morning.mp3",
  night: "/audios/members/prayer-night.mp3",
  blessing: "/audios/members/prayer-blessing.mp3",
};

export function audioSrcFor(id: string): string {
  if (id === "prosperity") return AUDIO_SRC.prosperity;
  if (id === "family") return AUDIO_SRC.family;
  if (id === "unity") return AUDIO_SRC.unity;
  if (id === "morning") return AUDIO_SRC.morning;
  if (id === "night") return AUDIO_SRC.night;
  if (id === "blessing") return AUDIO_SRC.blessing;
  return "";
}
