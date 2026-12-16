import type { Action, Story } from "../engine/types";
import { U } from "./units";

const say = (who: string, to: string, id: number, x: Partial<Extract<Action, { t: "say" }>> = {}): Action => ({ t: "say", who, to, text: U(id), ...x });
const nar = (id: number): Action => ({ t: "narrate", text: U(id) });

/**
 * PROLOGUE — units 0–14 (0:00 – 0:54). The doorway on the morning of the maths exam.
 * Staging (see docs/storyboard.md §Prologue): Lima (white uniform, blue ওড়না, admit card in hand) stands mid-room facing the door;
 * her mother stands in front of the door – the physical "block". Beats are 1:1 with aligned narration units, in order.
 */
export const prologue: Story = {
  key: "film-prologue",
  title: "প্রলোগ — দরজার সামনে",
  en: "Prologue — in front of the door",
  scene: "rainy-home",
  logline: "পরীক্ষার সকালে মা দরজা আটকে দাঁড়িয়ে আছেন; লিমা স্কুলের পোশাকে, হাতে প্রবেশপত্র।",
  roles: [
    { id: "lima", pool: ["lima"], spot: "mid", props: ["notebook"] },
    { id: "mother", pool: ["limaMa"], spot: "door-front" },
  ],
  beats: [
    say("lima", "mother", 0, { emo: "sad", g: "open" }),
    say("mother", "lima", 1, { emo: "worried" }),
    say("lima", "mother", 2, { emo: "disbelief" }),
    say("lima", "mother", 3, { emo: "worried", g: "explain" }),
    say("lima", "mother", 4, { emo: "sad" }),
    { t: "par", actions: [say("mother", "lima", 5, { emo: "nervous", g: "talk" }), { t: "look", who: "mother", at: "door", dur: 48 }] },
    say("lima", "mother", 6, { emo: "sad", g: "chest" }),
    // narration (the mother, looking back) — picture carries the memory
    { t: "par", actions: [nar(7), { t: "emote", who: "lima", emo: "sad" }, { t: "emote", who: "mother", emo: "embarrassed" }] },
    nar(8),
    { t: "par", actions: [nar(9), { t: "react", who: "lima", kind: "sigh", dur: 60 }] },
    { t: "par", actions: [nar(10), { t: "react", who: "mother", kind: "shake", dur: 50 }] },
    { t: "par", actions: [nar(11), { t: "emote", who: "lima", emo: "disappointed" }, { t: "seq", actions: [{ t: "wait", frames: 20 }, { t: "sit", who: "lima", spot: "cot-edge" }] }] },
    { t: "par", actions: [nar(12), { t: "emote", who: "mother", emo: "worried" }, { t: "look", who: "mother", at: "cot", dur: 70 }] },
    { t: "par", actions: [nar(13), { t: "look", who: "lima", at: "window", dur: 80 }] },
    nar(14),
  ],
};

export const FILM_STORIES: Story[] = [prologue];
