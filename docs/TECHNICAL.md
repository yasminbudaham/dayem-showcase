# How Zabayen is built and how to run it

## Built with
- Plain HTML, CSS and JavaScript. No build step, no server needed.
- `index.html` app shell, loader and footer · `app.js` all pages, sign in, dashboards and reports · `data.js` example businesses, products, discounts, categories, areas, events and demo accounts (edit it to add businesses) · `icons.js` the line icons used in the menu and buttons · `styles.css` design
- `vendor/qrcode.js` QR codes (MIT licence, Kazuhiko Arase)
- `fonts/` Arabic fonts El Messiri (titles) and Tajawal (text), SIL Open Font Licence. They apply only to Arabic letters; English stays in Times New Roman
- `manifest.json` + `sw.js` install on phones and work offline after the first visit
- Product photos are made smaller in the browser before they are saved (up to 5 per product)

## Where data is saved
- Since 15 Dec: a shared online database (Supabase, `cloud.js`), so an order placed on one phone reaches the business owner's phone within seconds, and accounts work on any phone. Each device also keeps a copy in the browser (localStorage, key `dy_db4`), so it still opens offline. Passwords are scrambled with SHA-256. Setup: [DATABASE_SETUP.md](DATABASE_SETUP.md) · plan: [DATABASE_PLAN.md](DATABASE_PLAN.md).
- Next: Sign in with Google (phase 2).
- Version 11: the Zabayen Rewards is worked out from each buyer's saves and orders, so no new table is needed.

## Run it
- **On a computer:** double-click `index.html`, or open the live link.
- **In VS Code:** open this folder, install the "Live Server" extension, right-click `index.html` → **Open with Live Server**.
- **On a phone:** open the live link, then Share → **Add to Home Screen** (iPhone) or menu → **Install app** (Android).
- After an update, if the old version still shows: refresh twice, or clear the site data in the browser.

## Files in docs/
| File | What it is |
|---|---|
| Zabayen_Proposal_Updated.pdf / .docx | Proposal: the idea, how it grew, what works today |
| Zabayen_Guide_for_Judges.docx | Guide for judges and for running the project |
| TRY_THE_DEMO.md | Demo accounts and a walkthrough |
| CHANGES.md | What changed on 12 Dec, with before and after pictures |
| DATABASE_PLAN.md | The tables, what goes in and out, and who can see what |
| SOURCES.md | All sources with links |
| zabayen-flow.png / .svg | Flowchart |
| QR_Cards_Zabayen.pdf, qr/ | Printable QR cards and one image per example business |
| Zabayen_Demo_Video.mp4 | 1-minute demo video |
| videos/ | How-to videos: buyer on a phone, business owner on a phone, admin on a laptop |
| changes/ | Pictures used in CHANGES.md |
| evidence-log.csv | Real contacts and tests, dated (initials or roles only) |
| *.jpg | Screenshots |
