# Guestlist

The RSVP list for the Riverside Product Summit, from the event coordinator's point of view. This is the capstone practice project for the course *Using Coding Tools to Design with AI*.

## Open the project

The usual way to use the app is its published [GitHub Pages site](https://sgomera.github.io/GuestlistOriginal/). Changes pushed to `main` are published there; it can take a few minutes for an update to appear.

To run a local copy, open this folder in VS Code and click **Go Live** in the status bar, or use another static HTTP server. Do not open `index.html` directly: browser storage can behave inconsistently with `file://` URLs.

Guest data is stored in the browser's local storage for the current site origin. It persists across refreshes in that browser, but does not sync between GitHub Pages and Live Server, between devices, or between different visitors.

## Before you build anything

Read two files first:

- **SPEC.md** — what the app does today, and a "Not built yet" list. That list is your menu for the practice task.
- **DESIGN.md** — the look the app follows. Point your AI at it so new work matches.

## Resetting the data

Added guests and other changes stick around, because the app remembers them in your browser. Click **Reset sample data** in the footer to restore the original twenty-eight guests.
