# How Dayem is built and how to run it

## Built with
- Plain HTML, CSS and JavaScript. No build step, no server needed.
- `index.html` app shell, loader and footer · `app.js` all pages, sign in, dashboards and reports · `data.js` example businesses, products, discounts, categories, areas, events and demo accounts (edit it to add businesses) · `styles.css` design
- `survey/index.html` field survey app for the souq (business owners, visitors, staff, souq office), with photos and Excel export
- `vendor/qrcode.js` QR codes (MIT licence, Kazuhiko Arase)
- `fonts/` Arabic fonts El Messiri (titles) and Tajawal (text), SIL Open Font Licence. They apply only to Arabic letters; English stays in Times New Roman
- `manifest.json` + `sw.js` install on phones and work offline after the first visit
- Product photos are made smaller in the browser before they are saved (up to 5 per product)

## Where data is saved
- Today: in the browser of each device (localStorage, key `dy_db3`). Orders, accounts, saves and products stay on that device. Passwords are scrambled with SHA-256.
- Next: a shared online database (Supabase), so orders reach business owners' phones and accounts work on any phone. Sign in with Google comes with it. Full plan: [DATABASE_PLAN.md](DATABASE_PLAN.md).

## Run it
- **On a computer:** double-click `index.html`, or open the live link.
- **In VS Code:** open this folder, install the "Live Server" extension, right-click `index.html` → **Open with Live Server**.
- **On a phone:** open the live link, then Share → **Add to Home Screen** (iPhone) or menu → **Install app** (Android).
- After an update, if the old version still shows: refresh twice, or clear the site data in the browser.

## Files in docs/
| File | What it is |
|---|---|
| Dayem_Proposal_Updated.pdf / .docx | Proposal: the idea, how it grew, what works today |
| Dayem_Guide_for_Judges.docx | Guide for judges and for running the project |
| Dayem_Register_a_Business_Guide.docx | Step-by-step guide with pictures for a business owner (example: YBME by Yasmin) |
| TRY_THE_DEMO.md | Demo accounts and a walkthrough |
| CHANGES.md | What changed on 12 Dec, with before and after pictures |
| DATABASE_PLAN.md | The tables, what goes in and out, and who can see what |
| SOURCES.md | All sources with links |
| dayem-flow.png / .svg | Flowchart |
| QR_Cards_Dayem.pdf, qr/ | Printable QR cards and one image per example business |
| Dayem_Demo_Video.mp4 | 1-minute demo video |
| videos/ | How-to videos: buyer on a phone, business owner on a phone, admin on a laptop |
| changes/ | Pictures used in CHANGES.md |
| evidence-log.csv | Real contacts and tests, dated (initials or roles only) |
| *.jpg | Screenshots |
