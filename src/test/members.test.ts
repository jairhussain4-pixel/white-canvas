import { describe, expect, it } from "vitest";

import { AUDIO_PRAYERS, PRAYER_CATEGORIES } from "@/lib/members-prayers";
import { MISSION_POOL, VERSES, VERSE_TAGS, missionsOfDay, verseOfDay } from "@/lib/members-content";
import { counselForFeeling } from "@/lib/members-counsel";
import { checkIn, EMPTY_PROSPERITY, EMPTY_STREAK, submitMissions, toggleMission } from "@/lib/members-streak";
import { AUDIO_SRC } from "@/components/members/audio-sources";

const ENGLISH_LEFTOVERS = [
  "Seed of Faith",
  "Sign out",
  "Today's missions",
  "Verse of the day",
  "Days in a row",
  "How is your heart today?",
  "Sacred Treasure Unlocked",
  "Enter your Sanctuary",
];

describe("Spanish members content", () => {
  it("includes 44 verses, 6 tags, 15 missions, 6 prayer categories and 6 audios", () => {
    expect(VERSES).toHaveLength(44);
    expect(VERSE_TAGS).toHaveLength(6);
    expect(MISSION_POOL).toHaveLength(15);
    expect(PRAYER_CATEGORIES).toHaveLength(6);
    expect(AUDIO_PRAYERS).toHaveLength(6);
  });

  it("keeps members copy in Spanish", () => {
    const blob = JSON.stringify({ VERSES, VERSE_TAGS, MISSION_POOL, PRAYER_CATEGORIES, AUDIO_PRAYERS });
    for (const leftover of ENGLISH_LEFTOVERS) {
      expect(blob).not.toContain(leftover);
    }
    expect(AUDIO_PRAYERS.map((audio) => audio.title)).toEqual([
      "Oración por la Prosperidad",
      "Oración por Mi Familia",
      "Oración por la Unidad",
      "Consagración de la Mañana",
      "Oración Nocturna de Paz",
      "Oración de Bendición",
    ]);
  });

  it("picks a stable verse and three missions for a calendar day", () => {
    expect(verseOfDay("2026-12-22")).toEqual(verseOfDay("2026-12-22"));
    expect(missionsOfDay("2026-12-22")).toHaveLength(3);
  });

  it("maps each Spanish audio to a public MP3", () => {
    expect(AUDIO_SRC.prosperity).toBe("/audios/members/prayer-prosperity.mp3");
    expect(AUDIO_SRC.family).toBe("/audios/members/prayer-family.mp3");
    expect(AUDIO_SRC.unity).toBe("/audios/members/prayer-unity.mp3");
    expect(AUDIO_SRC.morning).toBe("/audios/members/prayer-morning.mp3");
    expect(AUDIO_SRC.night).toBe("/audios/members/prayer-night.mp3");
    expect(AUDIO_SRC.blessing).toBe("/audios/members/prayer-blessing.mp3");
  });
});

describe("Members streak and counsel", () => {
  it("starts prosperity at 76 and adds 2% per submitted mission", () => {
    expect(EMPTY_PROSPERITY.value).toBe(76);
    const next = submitMissions(EMPTY_PROSPERITY, "2026-12-22", ["pray", "verse", "audio"]);
    expect(next.value).toBe(82);
  });

  it("checks in a first-day streak of 1", () => {
    const next = checkIn(EMPTY_STREAK, "2026-12-22");
    expect(next.streak).toBe(1);
    expect(next.best).toBe(1);
    expect(toggleMission(next, "2026-12-22", "pray").missions["2026-12-22"]).toEqual(["pray"]);
  });

  it("returns Spanish counsel with a verse, prayer and matching audio", () => {
    const reply = counselForFeeling("Me preocupan el dinero y las cuentas, siento mucha presión.");
    expect(reply.audio).toBe("prosperity");
    expect(reply.reply).toContain("Versículo:");
    expect(reply.reply).toContain("Oración:");
    expect(reply.reply).toContain("Oración por la Prosperidad");
  });
});
