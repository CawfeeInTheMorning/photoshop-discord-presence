// Local bridge: receives updates from the Photoshop panel over WebSocket
// and forwards them to the Discord desktop client via Rich Presence IPC.
const { WebSocketServer } = require("ws");
const { Client } = require("@xhayper/discord-rpc");

// Put your Discord Application ID here (or set DISCORD_CLIENT_ID).
const CLIENT_ID = process.env.DISCORD_CLIENT_ID || "1581460863603318908";
const PORT = 6473;

const rpc = new Client({ clientId: CLIENT_ID });
let rpcReady = false;
let lastPayload = null;

rpc.on("ready", () => {
  rpcReady = true;
  console.log("Connected to Discord as", rpc.user?.username);
  if (lastPayload) apply(lastPayload);
});
rpc.on("disconnected", () => { rpcReady = false; setTimeout(login, 10000); });

function login() {
  rpc.login().catch((e) => {
    console.log("Discord not reachable, retrying in 10s:", e.message);
    setTimeout(login, 10000);
  });
}
login();

function apply(p) {
  lastPayload = p;
  if (!rpcReady) return;
  if (p.type === "idle") {
    rpc.user?.setActivity({
      details: "Idle in Photoshop",
      largeImageKey: "photoshop",
      largeImageText: "Adobe Photoshop",
    });
    return;
  }
  rpc.user?.setActivity({
    details: `Editing ${p.docName}`.slice(0, 128),
    state: `${p.layers} layer${p.layers === 1 ? "" : "s"}`,
    startTimestamp: new Date(p.startTimestamp),
    largeImageKey: "photoshop",       // upload an asset with this name in the Developer Portal
    largeImageText: "Adobe Photoshop",
  });
}

const wss = new WebSocketServer({ host: "127.0.0.1", port: PORT });
wss.on("connection", (sock) => {
  console.log("Photoshop panel connected");
  sock.on("message", (data) => {
    try { apply(JSON.parse(data)); } catch (e) { console.error("Bad message", e); }
  });
  sock.on("close", () => {
    console.log("Photoshop panel disconnected — clearing presence");
    lastPayload = null;
    if (rpcReady) rpc.user?.clearActivity();
  });
});
console.log(`Bridge listening on ws://127.0.0.1:${PORT}`);
