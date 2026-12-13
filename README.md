# Photoshop → Discord Rich Presence

Shows on your Discord profile:

- **Editing &lt;file name&gt;**
- **N layers** (counts layers inside groups too)
- **Elapsed time** = total time you've spent with that document active (saved between sessions)

Photoshop plugins (UXP) can't talk to Discord directly, so there are two parts:

- `plugin/`: a Photoshop panel that reads the document info
- `bridge/`: a small Node.js program that passes it to Discord

## 1. Create a Discord application
1. Go to https://discord.com/developers/applications and click **New Application**. Name it "Photoshop", since the name is what shows as "Playing Photoshop".
2. Copy the **Application ID**.
3. Optional: under **Rich Presence → Art Assets**, upload a Photoshop icon named `photoshop`.

## 2. Run the bridge
Requires Node.js 18+.
```powershell
cd bridge
npm install
$env:DISCORD_CLIENT_ID = "your-application-id"; npm start
```
(Or paste the ID into `bridge/index.js`.) Keep it running while you work, with the Discord desktop app open.

## 3. Load the plugin
1. Install **Adobe UXP Developer Tool** from Creative Cloud.
2. **Add Plugin** → select `plugin/manifest.json` → **Load**.
3. In Photoshop: **Plugins → Discord Presence**. The panel should say *connected*.

To install it permanently, use **Package** in UXP Developer Tool to make a `.ccx` file, then double-click that file.

## Start the bridge automatically
From the `bridge` folder:
```powershell
powershell -ExecutionPolicy Bypass -File .\install-autostart.ps1
```
The bridge then starts hidden every time you log into Windows. Run `uninstall-autostart.ps1` the same way to undo it.

## Notes
- Time is only counted while a document is the active tab and the panel is loaded.
- Untick "Show file name" to show "Editing a project" instead of the file name.
- The plugin and bridge talk over port 6473 on your own computer only.

## Legal
- [Terms of Service](TERMS.md)
- [Privacy Policy](PRIVACY.md)

Not affiliated with Adobe or Discord.
