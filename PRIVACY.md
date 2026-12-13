# Privacy Policy

_Last updated: December 13, 2026_

This policy covers **Photoshop Discord Presence** ("the app"): the Photoshop plugin and the local bridge program in this repository.

## Summary
The app runs entirely on your own computer. It does not collect, store, or send any data to the developer or to any third-party server. There are no accounts, no analytics, and no tracking.

## What the app reads
While Photoshop is open, the plugin reads, from the active document:
- the document's file name
- the number of layers
- how long the document has been the active document

## Where that information goes
- **To the local bridge**, over a connection that is restricted to your own computer (`127.0.0.1`). It never leaves your computer this way.
- **To your Discord client**, through Discord's local Rich Presence interface. Discord then shows it on your profile as your activity status, to the people who can see your activity status. How Discord handles this information is governed by [Discord's Privacy Policy](https://discord.com/privacy).

You can hide the file name at any time by unticking **Show file name on Discord** in the plugin panel. You can stop sharing entirely by closing the panel, stopping the bridge, or turning off activity sharing in Discord's settings.

## What the app stores
The plugin saves the total time spent per document in Photoshop's local plugin storage on your computer, so the timer survives restarts. This is never uploaded anywhere. Uninstalling the plugin removes it.

## Children
The app is not directed at children under 13, and it collects no personal information from anyone.

## Changes
Changes to this policy are published in this repository. The commit history shows every past version.

## Contact
Questions? Open an issue on this repository: https://github.com/CawfeeInTheMorning/photoshop-discord-presence/issues
