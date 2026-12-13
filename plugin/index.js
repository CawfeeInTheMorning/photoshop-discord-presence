// Photoshop UXP side: tracks time per document + layer count, sends it to the local bridge.
const { app } = require("photoshop");

const BRIDGE_URL = "ws://127.0.0.1:6473";
const TICK_MS = 5000;
const STORE_KEY = "psPresenceTimes";

// Accumulated active seconds per document, persisted across sessions.
let times = {};
try { times = JSON.parse(localStorage.getItem(STORE_KEY) || "{}"); } catch (e) { times = {}; }

let ws = null;
let lastTick = Date.now();
const $ = (id) => document.getElementById(id);

function connect() {
  try {
    ws = new WebSocket(BRIDGE_URL);
    ws.onopen = () => { $("status").textContent = "connected"; $("status").className = "ok"; send(); };
    ws.onclose = () => { $("status").textContent = "disconnected"; $("status").className = "bad"; ws = null; setTimeout(connect, 5000); };
    ws.onerror = () => { try { ws.close(); } catch (e) {} };
  } catch (e) {
    setTimeout(connect, 5000);
  }
}

function countLayers(layers) {
  let n = 0;
  for (const l of layers) {
    n++;
    if (l.layers && l.layers.length) n += countLayers(l.layers);
  }
  return n;
}

function docKey(doc) {
  // Saved files: use full path so time survives renames of other docs. Unsaved: use title.
  try { if (doc.path) return doc.path; } catch (e) {}
  return "unsaved:" + doc.title;
}

function fmt(sec) {
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
  return h ? `${h}h ${m}m` : `${m}m`;
}

function snapshot() {
  const doc = app.activeDocument;
  if (!doc) return null;
  return {
    key: docKey(doc),
    name: doc.title,
    layers: countLayers(doc.layers),
  };
}

function tick() {
  const now = Date.now();
  const delta = Math.min((now - lastTick) / 1000, TICK_MS / 1000 * 3); // ignore big gaps (sleep etc.)
  lastTick = now;

  const snap = snapshot();
  if (snap) {
    times[snap.key] = (times[snap.key] || 0) + delta;
    localStorage.setItem(STORE_KEY, JSON.stringify(times));
  }
  render(snap);
  send(snap);
}

function render(snap) {
  $("doc").textContent = snap ? snap.name : "—";
  $("time").textContent = snap ? fmt(times[snap.key] || 0) : "—";
  $("layers").textContent = snap ? String(snap.layers) : "—";
}

function send(snap = snapshot()) {
  if (!ws || ws.readyState !== 1) return;
  const payload = snap
    ? {
        type: "update",
        docName: $("showName").checked ? snap.name : "a project",
        layers: snap.layers,
        // Discord shows "elapsed" from a start timestamp, so back-date it by time spent.
        startTimestamp: Math.floor(Date.now() - (times[snap.key] || 0) * 1000),
      }
    : { type: "idle" };
  ws.send(JSON.stringify(payload));
}

connect();
setInterval(tick, TICK_MS);
tick();
