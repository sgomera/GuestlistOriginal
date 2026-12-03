# Plan: Contextual RSVP status filter

**Status:** Implemented on `feature/contextual-guest-filter` and verified in a browser.

## Goal

Add a responsive status filter to the guest list. Coordinators can choose one or more RSVP statuses in a contextual panel, preview the matching guest count, and apply the selection. The unfiltered guest list remains the default.

The current status values are `going`, `maybe`, `declined`, and `no reply`. New guests default to `no reply`.

## Scope boundary

Make no unrelated changes. Leave the event header, add-guest form, footer, and guest cards' appearance, content, and layout as they are. Only add the filter controls and the behavior and display needed for filtering, the result count, and the filtered empty state. Filtering may hide or show existing guest cards, but must not redesign or otherwise change them.

## Interaction

1. Add a controls row immediately below the **Guests** heading and above the guest list. When one or more filters are active, show a left-aligned group of status pills in this row. Each pill shows the status name and a close icon; clicking it removes just that status filter and immediately updates the guest list. Keep the **Filter** button, with a conventional funnel icon and visible text label, on the right.
2. Clicking **Filter** opens a contextual panel anchored to the button. Use native, labeled checkboxes for **Select all** and the four statuses.
3. Checkbox changes update a preview count inside the panel. Show the count between the checkboxes and action row only when one or more statuses are selected. Format it as `N guests`, using `1 guest` for a single result.
4. The panel's last row contains **Reset filter** on the left as a low-hierarchy button and a filled **Filter** button on the right. Clicking **Filter** applies the selected statuses, updates the list, and closes the panel.
5. Always show a guest count immediately below the guest list or its empty state, whether or not filters are active. It reflects the number currently displayed, including `0 guests` when no guests match.
6. If applied filters return no guests, replace the list rows with a plain-language empty state. Use a heading one level below **Guests**: the current **Guests** heading is an `<h2>`, so use an `<h3>` for the empty-state title. Use **“No guests match these filters.”** as the title, followed by a normal-font paragraph naming the selected statuses, such as **“No guests have the selected RSVP statuses: Declined.”** Add a **Remove all filters** button to return to the full list.

## Behavior

- **Select all** toggles all four statuses. All statuses selected is equivalent to showing the unfiltered list.
- Treat checkbox changes as a draft until the panel's filled **Filter** button is clicked.
- When opening the panel, show the currently applied selection. If the panel is dismissed without applying, discard draft changes; reopening it restores the applied selection.
- Show one pill per applied status in the controls row. Removing a pill removes only that status from the applied filters, updates the list and count immediately, and keeps any open panel's checkboxes and preview in sync.
- Applying with no statuses selected shows the unfiltered list.
- **Reset filter** clears both draft and applied selections, restores the full list, and closes the panel.
- Filter selections are temporary UI state; do not save them to local storage. Guest data and the existing reset-sample-data behavior remain unchanged.
- Keep the header's `going` count based on all guests, not only the filtered results.

## Design and accessibility

- Follow [DESIGN.md](./DESIGN.md): warm neutral surfaces, white panel, warm border, 10px corner radius, violet accent, comfortable spacing, and plain, friendly sentence-case copy.
- Reuse the existing filled button treatment for applying the filter. Style **Reset filter** as a quieter text/tertiary action.
- Keep the menu within the viewport on narrow screens; allow its controls and action row to wrap or stack without horizontal scrolling.
- Let the status-pill group wrap on narrow screens while keeping the **Filter** button usable and avoiding horizontal overflow. Give each close-icon button an accessible name that identifies the status it removes.
- Keep the visible **Filter** text beside the decorative funnel icon. Use a button with `aria-expanded` and `aria-controls`, associate every checkbox with a label, preserve visible keyboard focus, and support closing with Escape and an outside click.
- Do not use color as the only indication of selected statuses or results.

## Implementation outline

1. **`index.html`** — Add the controls row and filter panel after the **Guests** heading, plus a results/empty-state region and a guest-count element directly below it. Use an `<h3>` title and a normal `<p>` subtitle in the empty state, one heading level below the current `<h2>Guests</h2>`. Preserve the existing guest-list element and script-loading order.
2. **`js/guests.js`** — Keep the full guest data as the source of truth. Add draft and applied status selections, filter the loaded guests during rendering, update the panel preview, status pills, and always-visible result count, and leave the header's going count based on the full list. Ensure adding a guest rerenders correctly when a filter is active.
3. **`css/styles.css`** — Style the controls, status pills and their remove buttons, panel, checkbox rows, preview count, action row, result count, and empty state using existing tokens and spacing. Add narrow-screen rules alongside the current `640px` breakpoint.
4. **`SPEC.md`** — Update the project specification to document the completed status filter, including its controls, removable status pills, guest counts, and filtered empty state. Move status filtering and the filtered no-results state from **Not built yet** to the implemented feature list.

Do not change guest persistence or add dependencies.

## Verification checklist

- Open the panel with mouse and keyboard; confirm it is positioned correctly and stays within the viewport on desktop and mobile widths.
- Confirm each status checkbox and **Select all** behave correctly, including clearing a previously selected set.
- Confirm the preview count updates for one status and multiple statuses, is hidden with no selections, and counts matching guests correctly.
- Apply a selection and verify only matching rows appear, the panel closes, the result count updates, and the header's going count remains global.
- Verify each active status appears as a pill; removing a pill removes only that filter, immediately updates the list and count, and synchronizes the open panel if applicable.
- Apply no selections and reset filters; verify both show the full list and the count remains visible.
- Verify the guest count appears immediately below the list with and without filters. Verify a filtered zero-result state uses the correct heading level, a normal-font subtitle naming the selected statuses, and a **Remove all filters** action that returns to the full list.
- Add a guest while a filter is active and verify the list, counts, and stored guest data stay consistent.
- Confirm Escape and outside click close the panel, focus remains usable, and there are no horizontal overflows at narrow widths.
