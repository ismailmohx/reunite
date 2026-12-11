# Reunite

**Help lost things find their way home.** Reunite is a responsive lost-and-found web app concept for communities. People can post lost or found reports, browse by category and area, and save reports they want to revisit.

## Run it

Open `index.html` in a browser. There is no build step or dependency install.

## What works in this version

- Browse clearly marked example reports, including a sample lost-and-found pet match.
- Search report titles, descriptions, areas, and poster names.
- Filter by lost/found status, category, and approximate area.
- Add a report and keep it in browser storage on this device.
- Save reports locally to revisit them.
- Use a layout that adapts to phones, tablets, and desktop screens.

## Privacy and current limits

This is a local-first prototype, not yet a shared service: reports and saved items live only in the current browser. The example cards are fictional. There is no account system, phone verification, cross-device sync, or in-app messaging yet. Reunite asks for a rough area rather than exact coordinates and warns people not to post phone numbers, home addresses, or sensitive identifying details.

To let real people see one another's reports, the next version needs a backend, secure accounts, report moderation and expiry, and a private contact flow. Phone verification should be added only with a trusted authentication provider and a clear privacy policy. Exact location sharing should not be required.

## Stack

Vanilla HTML, CSS, and JavaScript. Google Fonts are optional; system fallbacks keep the page readable without them.

