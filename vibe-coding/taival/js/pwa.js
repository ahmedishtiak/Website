/* Taival PWA: service worker registration, install prompt, update notice */
"use strict";
const PWA = { prompt: null, installed: matchMedia("(display-mode: standalone)").matches || navigator.standalone === true };
(function () {
  if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return; // file:// can't run a service worker
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").then(reg => {
      const ready = w => { if (navigator.serviceWorker.controller) w.postMessage("skipWaiting"); }; // older versions waiting from before: start them
      if (reg.waiting) ready(reg.waiting);
      reg.addEventListener("updatefound", () => { const w = reg.installing; w && w.addEventListener("statechange", () => { if (w.state === "installed") ready(w); }); });
    }).catch(err => console.warn("Service worker not registered", err));
    let reloading = false;
    // a new version took over: reload now, or after a session/game ends so no answers are lost
    const busy = () => /^\/(practice\/.|yki\/.)/.test(CUR) || /^\/play$/.test(CUR);
    const reloadNow = () => { if (reloading) return; reloading = true; location.reload(); };
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!busy()) return reloadNow();
      window.addEventListener("hashchange", function h() { if (!busy()) { window.removeEventListener("hashchange", h); reloadNow(); } });
    });
    // check for a new version whenever the app comes back to the front
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {}); });
  });
  function showUpdate(worker) {
    const t = $("#toast"); if (!t) return;
    t.innerHTML = `A new version of Taival is ready. <button class="btn sm pri" style="margin-left:10px" data-upd>Update</button><button class="btn sm ghost" style="margin-left:6px" data-later>Later</button>`;
    t.classList.add("on"); clearTimeout(t._t);
    t.querySelector("[data-later]").onclick = () => t.classList.remove("on");
    t.querySelector("[data-upd]").onclick = async () => {
      t.innerHTML = "Updating…";
      // a newer version may have replaced the one this message was for: ask whichever is waiting now
      const reg = await navigator.serviceWorker.getRegistration().catch(() => null);
      const w = (reg && reg.waiting) || worker;
      if (w && w.state !== "redundant") w.postMessage("skipWaiting");
      setTimeout(() => location.reload(), 1500); // if the switch-over doesn't reload the page, reload anyway
    };
  }
})();
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); PWA.prompt = e; document.body.classList.add("can-install"); });
window.addEventListener("appinstalled", () => { PWA.prompt = null; PWA.installed = true; document.body.classList.remove("can-install"); toast("Taival is installed. Open it from your apps."); });
async function pwaInstall() {
  if (PWA.prompt) { PWA.prompt.prompt(); const r = await PWA.prompt.userChoice; PWA.prompt = null; document.body.classList.remove("can-install"); if (r.outcome === "accepted") toast("Installing Taival…"); return; }
  if (/iphone|ipad|ipod/i.test(navigator.userAgent)) toast("On iPhone or iPad: tap Share, then Add to Home Screen.");
  else if (location.protocol === "file:") toast("To install, open Taival from a web address (http or https), not as a file.");
  else toast("Use your browser menu: Install app, or Add to Home Screen.");
}
function installHTML() {
  if (PWA.installed) return `<div class="set"><div><b>App</b><small>Taival is installed and works offline.</small></div><span class="tg c">${icon("check", "s")} Installed</span></div>`;
  return `<div class="set"><div><b>Install the app</b><small>Get Taival on your phone or desktop. It opens in its own window and works offline.</small></div><button class="btn sm pri" data-install>${icon("download", "s")} Install</button></div>`;
}
/* ---------- window bar: blend it in, and hide it in full screen ----------
   Desktop installed app only. A click or tap on empty space toggles it: one shows the bar, the next hides it.
   Escape also shows it (browser built-in). Full screen is what hides it. */
const isDesktopApp = () => matchMedia("(display-mode: standalone), (display-mode: window-controls-overlay), (display-mode: fullscreen)").matches && matchMedia("(pointer: fine)").matches;
// window buttons take their background from theme-color: match the app so there's no dark bar
function syncThemeColor() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#06070B";
  let m = document.querySelector('meta[name="theme-color"]'); if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
  m.content = bg;
}
const FS_ICON = { hide: '<path d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4"/>', show: '<path d="M9 4v4a1 1 0 0 1-1 1H4M15 4v4a1 1 0 0 0 1 1h4M9 20v-4a1 1 0 0 0-1-1H4M15 20v-4a1 1 0 0 1 1-1h4"/>' };
function fsButton() {
  const b = $("#fsBtn"); if (!b) return;
  b.hidden = !isDesktopApp() || !document.fullscreenEnabled;
  const on = !!document.fullscreenElement;
  b.innerHTML = `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${on ? FS_ICON.show : FS_ICON.hide}</svg>`;
  b.title = on ? "Show the window bar (Esc, F or click)" : "Hide the window bar (F or click)"; b.setAttribute("aria-label", b.title);
  document.body.classList.toggle("is-fs", on);
}
function hideBar() { if (!document.fullscreenElement && document.fullscreenEnabled) document.documentElement.requestFullscreen({ navigationUI: "hide" }).catch(() => {}); }
function showBar() { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }
function toggleBar() { document.fullscreenElement ? showBar() : hideBar(); }
document.addEventListener("fullscreenchange", fsButton);
// clicks on controls, words and cards do their own job; only empty space toggles the bar
const BAR_IGNORE = "#pcard,.focus .tile,a,button,input,select,textarea,label,summary,option,[contenteditable],[role=button],[data-say],[data-word],[data-w],[data-rule],[data-tile],[data-untile],.tok,.w-tap,.opt,.wt,.bub,.hint,.key,.chip,.rc,.pi,.sheet,.modal,.pal,.toast,.dock,.conf";
function barClick(e) {
  if (!isDesktopApp() || S.settings.hideBar === false || e.button !== 0) return;
  if (e.target.closest && e.target.closest(".fs-edge")) { toggleBar(); return; }
  if (e.target.closest && e.target.closest(BAR_IGNORE)) return;
  if (["#modal", "#sheet", "#pal"].some(id => { const el = $(id); return el && el.classList.contains("on"); })) return;
  const sel = window.getSelection && String(window.getSelection()); if (sel && sel.trim()) return;   // selecting text, not toggling
  toggleBar();
}
document.addEventListener("click", barClick);
document.addEventListener("click", e => {
  if (e.target.closest("#fsBtn")) { toggleBar(); return; }
  const hb = e.target.closest("[data-hidebar] button"); if (hb) { S.settings.hideBar = hb.dataset.v === "1"; save(); $$("[data-hidebar] button").forEach(b => b.classList.toggle("on", b === hb)); if (!S.settings.hideBar) showBar(); }
});
// Escape: when the bar is hidden, the browser itself shows it. Browsers never let Escape start
// full screen, so to hide the bar again press F, or click empty space.
document.addEventListener("keydown", e => {
  if (!isDesktopApp() || S.settings.hideBar === false || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key.toLowerCase() === "f" && !e.ctrlKey && !e.metaKey && !e.altKey) { toggleBar(); return; }
  if (e.key === "Escape" && !document.fullscreenElement && !["#modal", "#sheet", "#pal"].some(id => { const el = $(id); return el && el.classList.contains("on"); }) && !toggleBar.hinted) { toggleBar.hinted = true; toast("To hide the window bar: click empty space or press F. (Browsers don't let Esc go full screen.)"); }
});
window.addEventListener("load", () => { document.body.insertAdjacentHTML("beforeend", '<div class="fs-edge" title="Show the window bar" aria-hidden="true"></div>'); fsButton(); syncThemeColor(); });
function windowBarHTML() {
  if (!isDesktopApp()) return "";
  const on = S.settings.hideBar !== false;
  return `<div class="set"><div><b>Click to show or hide the window bar</b><small>Click or tap empty space: once to show the bar, again to hide it. Esc also shows it, and F toggles it.</small></div><div class="seg" data-hidebar><button class="${on ? "on" : ""}" data-v="1">On</button><button class="${on ? "" : "on"}" data-v="0">Off</button></div></div>`;
}

/* recorded audio for offline use: download every file for the chosen voice into the media cache */
const AUDIO_DL = { busy: false, done: 0, total: 0 };
function audioOfflineHTML() {
  const v = vcode(S.settings.voiceGender), n = audioCount(v), name = v === "m" ? "Harri" : "Noora";
  if (!n) return "";
  const can = "caches" in window && /^https?:$/.test(location.protocol);
  return `<div class="set"><div><b>Audio offline</b><small>${n.toLocaleString()} recordings by ${name}. Each one is saved as you play it. To save them all now, download them (about ${Math.max(1, Math.round(n * 9 / 1024))} MB).</small></div>${can ? `<button class="btn sm" data-audiodl id="audiodl">${AUDIO_DL.busy ? `Saving ${AUDIO_DL.done}/${AUDIO_DL.total}` : icon("download", "s") + " Download"}</button>` : `<span class="dim" style="font-size:12px">Needs the installed app</span>`}</div>`;
}
async function audioDownload() {
  if (AUDIO_DL.busy) return;
  const v = vcode(S.settings.voiceGender), ext = (window.TV_AUDIO && TV_AUDIO.ext) || "mp3";
  const urls = [...audioSet(v)].map(h => new URL(`audio/${v}/${h.slice(0, 2)}/${h}.${ext}`, location.href).href);
  const cache = await caches.open("taival-media-v1"), have = new Set((await cache.keys()).map(r => r.url));
  const todo = urls.filter(u => !have.has(u));
  Object.assign(AUDIO_DL, { busy: true, done: urls.length - todo.length, total: urls.length });
  let i = 0, failed = 0;
  const btn = () => { const b = $("#audiodl"); if (b) b.textContent = `Saving ${AUDIO_DL.done}/${AUDIO_DL.total}`; };
  const worker = async () => { while (i < todo.length) { const u = todo[i++]; try { const r = await fetch(u); if (r.ok) await cache.put(u, r); else failed++; } catch (e) { failed++; } AUDIO_DL.done++; if (AUDIO_DL.done % 20 === 0) btn(); } };
  await Promise.all(Array.from({ length: 6 }, worker));
  AUDIO_DL.busy = false; const b = $("#audiodl"); if (b) b.innerHTML = icon("check", "s") + " Saved";
  toast(failed ? `Saved ${AUDIO_DL.total - failed} recordings. ${failed} couldn't be saved; try again when online.` : "All recordings saved. Audio now works offline.");
}
document.addEventListener("click", e => { if (e.target.closest("[data-install]")) pwaInstall(); if (e.target.closest("[data-audiodl]")) audioDownload(); });
