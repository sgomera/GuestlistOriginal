# SPEC — Guestlist

One page: the guest list for the Riverside Product Summit, a company event, seen from the event coordinator's point of view.

## What exists today

- A header with the event name, the date, and a count of guests who are going.
- The guest list. Each row shows: an initials avatar, the guest's name, their email, a plus-ones count, and an RSVP status badge.
- Four RSVP statuses: going, maybe, declined, no reply.
- An "Add guest" form (name and email). New guests start as "no reply" with no plus-ones.
- The data is saved in the browser's local storage, so changes survive a refresh. The "Reset sample data" link in the footer restores the original list.

## Not built yet

- Filter the list by RSVP status
- Search
- Empty states (what the list shows when there are no guests to display)
- Validation on the Add guest form
