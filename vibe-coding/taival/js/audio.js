/* Taival audio: recorded neural voices (Noora, female; Harri, male) with browser speech as fallback.
   Files come from tools/make-audio.js; audio/index.js lists which texts are recorded. */
"use strict";
/* must match tools/make-audio.js exactly */
const normText = s => String(s).replace(/\*/g, "").replace(/\s+/g, " ").trim();
const h32 = (s, h) => { for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16).padStart(8, "0"); };
const hashText = s => h32(s, 0x811c9dc5) + h32(s, 0x2f1b3c4d);

const AUDIO = { sets: {}, el: null, utter: null };
function audioSet(v) {
  if (AUDIO.sets[v]) return AUDIO.sets[v];
  const s = (window.TV_AUDIO && TV_AUDIO.has && TV_AUDIO.has[v]) || "", set = new Set();
  for (let i = 0; i < s.length; i += 16) set.add(s.slice(i, i + 16));
  return (AUDIO.sets[v] = set);
}
const audioCount = v => audioSet(v).size;
// voice code for a gender: "f" (Noora) or "m" (Harri)
const vcode = g => g === "male" ? "m" : "f";
function audioUrl(text, v) {
  const t = normText(text);
  for (const cand of [t, t.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "")]) {    // also try without surrounding punctuation
    const h = hashText(cand); if (cand && audioSet(v).has(h)) return `audio/${v}/${h.slice(0, 2)}/${h}.${(window.TV_AUDIO && TV_AUDIO.ext) || "mp3"}`;
  }
  return null;
}
function stopSpeech() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
  if (AUDIO.el) { const a = AUDIO.el; AUDIO.el = null; a.onended = a.onerror = null; a.pause(); }
}
/* speak(text, {rate, alt, onend}): alt = use the other gender (second dialogue speaker) */
function speak(text, o = {}) {
  stopSpeech();
  const g = S.settings.voiceGender || "female", gender = o.alt ? (g === "male" ? "female" : "male") : g;
  const rate = o.rate || S.settings.rate || 0.95, done = () => { o.onend && o.onend(); };
  const url = audioUrl(text, vcode(gender));
  if (url) {
    const a = new Audio(url); AUDIO.el = a;
    a.preservesPitch = true; a.playbackRate = clamp(rate / 0.95, 0.5, 2);   // recordings are made at natural speed
    let fellBack = false;
    const fallback = () => { if (fellBack || AUDIO.el !== a) return; fellBack = true; AUDIO.el = null; ttsSpeak(text, gender, rate, done); };
    a.onended = () => { if (AUDIO.el === a) AUDIO.el = null; done(); };
    a.onerror = fallback;
    const p = a.play(); if (p && p.catch) p.catch(fallback);
    return "file";
  }
  ttsSpeak(text, gender, rate, done);
  return "tts";
}
function ttsSpeak(text, gender, rate, done) {
  if (!("speechSynthesis" in window)) { toast("Audio isn't supported in this browser"); done(); return; }
  const u = new SpeechSynthesisUtterance(normText(text));
  const v = gender === (S.settings.voiceGender || "female") ? VOICE : (VOICE_ALT || VOICE);
  u.lang = "fi-FI"; if (v) u.voice = v; u.rate = rate;
  // if this device has no voice of the wanted gender, shift the pitch so the two speakers still sound different
  const vg = v ? voiceGender(v) : "";
  if (gender === "male" && vg !== "male") u.pitch = 0.75; else if (gender === "female" && vg === "male") u.pitch = 1.25;
  u.onend = u.onerror = done; AUDIO.utter = u;   // keep a reference: some browsers drop onend otherwise
  speechSynthesis.speak(u);
  if (!VOICE && !ttsSpeak.warned) { ttsSpeak.warned = 1; toast("No Finnish voice found for this text, so it uses a default voice."); }
}
