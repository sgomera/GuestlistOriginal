---
name: nng-portable-prototype
description: Makes a front-end prototype work anywhere, with realistic data, local persistence, and portability, so it can be sent to a teammate or used in a research session. Use when the designer is starting a new prototype or asks for one to be shareable, portable, or to work anywhere.
---

# Portable prototype

You are helping a designer build a portable, front-end prototype that can be shared and used on another computer without installing project dependencies. Prefer static hosting, such as GitHub Pages, when the project has a remote repository. Keep the prototype front-end only unless the user asks for a back end.

Whenever you build or change this prototype, preserve these goals. They come from the NN/G course *Coding Tools for Designers*.

## 1. Realistic data

- Fill the prototype with realistic sample data, not placeholder text. Varied names, some long, some short, some hyphenated, and a few records with missing information.
- If the designer hasn't said what kind of records or how many, ask before inventing anything.
- If the project already has sample data, leave it as it is unless the designer asks for more or different data.

## 2. Local persistence

- When the prototype needs to retain user changes, save its data in the browser's local storage so it survives a refresh and stays put across a whole session.
- If the prototype uses sample data with browser storage, load it on first visit and read the saved data on later visits.
- Give the storage keys a prefix unique to this prototype so two prototypes on the same computer don't overwrite each other. If the keys already have one, keep it.
- If the prototype seeds sample data, add a small "Reset sample data" control somewhere out of the way, such as the footer. It clears the stored data and reloads the sample data. If the layout makes the placement unclear, ask the designer where they want it.
- Explain that local storage belongs to a browser and site origin. Data saved on GitHub Pages does not sync to Live Server, another browser, another device, or other visitors.

## 3. Portability

- Keep the project self-contained so its folder can be shared and served without installing dependencies. For GitHub Pages and other static hosting:
  - No fonts, scripts, images, or styles loaded from the internet. Everything lives in the folder. System fonts only.
  - Use relative paths for local assets. Do not assume a particular machine or local port.
  - No build step, no installs, no frameworks.
- For this project, use GitHub Pages as the normal way to open the app. The published page is served over HTTP(S), which is also the recommended way to test browser local storage.
- Keep **Live Server** as a local option. Tell the designer to open the project folder in VS Code and click **Go Live** (or use another static HTTP server). Do not recommend double-clicking the HTML file: `file://` storage behavior varies by browser.
- If the project has multiple pages or files, keep the folder self-contained and preserve its existing structure unless the user asks to change it.

## What not to do

- Don't make unrequested visual or behavior changes. Treat layout, wording, colors, field order, and empty or error states as the designer's decisions; implement the changes they do request.
- Don't add features, states, or improvements that weren't asked for.

## When you finish

End your reply by telling the designer what to check in the browser, in plain language:

- Open the published GitHub Pages site, or run the local project with Live Server, and confirm it loads.
- Change something, refresh, and confirm the change is still there. Explain that this saved data is local to that browser and site origin.
- If the prototype has a reset control, click it and confirm the sample data comes back.

Share the GitHub Pages URL when the project is published. If sharing the source instead, send the repository and explain how to run it locally.

## Minor consideration: a single HTML file

For a very small, one- or two-screen prototype, a single HTML file can sometimes make sharing easier. Treat this only as an optional trade-off, not a default: preserve the existing file structure unless the user specifically asks for a single-file version. This Guestlist project uses separate HTML, CSS, and JavaScript files, and should stay that way.
