# SPEC — Guestlist

One page: the guest list for the Riverside Product Summit, a company event, seen from the event coordinator's point of view.

## What exists today

- A header with the event name, the date, and a count of guests who are going.
- The guest list. Each row shows: an initials avatar, the guest's name, their email, a plus-ones count, and an RSVP status badge.
- Four RSVP statuses: going, maybe, declined, no reply.
- A contextual RSVP status filter with a status preview count, removable active-filter pills, and a guest count below the results.
- A filtered no-results state that identifies the selected statuses and lets the coordinator clear all filters.
- An "Add guest" form (name and email). New guests start as "no reply" with no plus-ones.
- The data is saved in the browser's local storage, so changes survive a refresh. The "Reset sample data" link in the footer restores the original list.

## Not built yet

- Search
- Empty states for other cases (what the list shows when there are no guests to display without filters)
- Validation on the Add guest form
