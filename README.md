<p align="center"><img src="assets/logo-full.png" alt="Dayem - Min Al Dhafra | دايم - من الظفرة" width="320"></p>

# Dayem - Min Al Dhafra | دايم - من الظفرة

**Tatweer Hackathon Edition 2 · Track 2: Community · Al Dhafra**

**Try it live:** https://yasminbudaham.github.io/dayem-showcase/

## The problem
Home and family businesses in Al Dhafra meet many buyers at festivals, but lose them when the festival ends.

## The solution
Dayem keeps that link all year.
1. **Scan** the Dayem QR card at the stall. It opens the producer's shop.
2. **Save** the producer on your phone (My producers).
3. **Order again** any time, or repeat your last order with one tap. WhatsApp is one tap away too.
4. **Receive** by pickup or delivery, and follow the order until it is delivered.

No app and no account for buyers. It works in English and Arabic, on phones, tablets and computers, and can be installed on the home screen.

## See it

| What | File |
|---|---|
| Live prototype | https://yasminbudaham.github.io/dayem-showcase/ |
| Demo video (1 minute, English and Arabic captions) | [docs/Dayem_Demo_Video.mp4](docs/Dayem_Demo_Video.mp4) |
| QR cards for the 5 producers (print and put on each stall) | [docs/QR_Cards_Dayem.pdf](docs/QR_Cards_Dayem.pdf) |
| QR images, one per file | [docs/qr/](docs/qr/) |
| Guide for the judges (accounts, how to try it, every file explained) | [docs/Dayem_Guide_for_Judges.docx](docs/Dayem_Guide_for_Judges.docx) |

## Screenshots
| Home | Buyer on a phone |
|---|---|
| ![Home](docs/home.jpg) | ![Phone flow](docs/phone-flow.jpg) |
| **Producer: my shop** | **Admin** |
| ![Producer](docs/producer.jpg) | ![Admin](docs/admin.jpg) |

## Try the demo
Buyers never log in. Producers and admins use **Producer / admin login**, then a pop-up asks: continue as **Producer** or **Admin**.

| Username | Password | Can continue as |
|---|---|---|
| judge | Judge@2026 | Admin or Producer (Um Saeed Dates) |
| admin | Admin@2026 | Admin |
| umsaeed | Dates@2026 | Producer (Um Saeed Dates) |
| sadu | Sadu@2026 | Producer (Bint Al Sadu) |

New producers press **New producer? Register your business**. The account and shop are saved in the app's database (passwords scrambled with SHA-256), and the shop appears to buyers after an admin approves it.

Suggested flow: open **Bait Al Luqaimat** → add 2 trays → **Send order** → log in as **judge**, choose **Admin**, see the order → log in again, choose **Producer** → confirm, ready, delivered → the buyer's **Track order** shows each step → **Order again** repeats it in one tap.

**QR cards** are printed and placed on the stall table, bags and boxes. Buyers scan the real card. The page that prints the cards is for producers and admins only.

## How it is built
- Plain HTML, CSS and JavaScript. No build step, no server needed.
- `index.html` app shell · `app.js` all pages · `data.js` producers, products, categories, demo accounts · `styles.css` design
- `vendor/qrcode.js` QR codes (MIT licence, Kazuhiko Arase) · `manifest.json` + `sw.js` install on phones and work offline
- Data is saved in the browser of each device (localStorage). The next step is a shared online database so orders reach producers' phones directly.

## Run it
- **On a computer:** double-click `index.html`, or open the live link above.
- **In VS Code:** open this folder, install the "Live Server" extension, right-click `index.html` → **Open with Live Server**.
- **On a phone:** open the live link, then Share → **Add to Home Screen** (iPhone) or menu → **Install app** (Android).

## Next steps
- Shared database and order alerts for producers
- Pilot with 2 or 3 real home businesses at the next festival
- Reminders when a seasonal product is back, a festival map of all stalls, simple payment links

Made by Yasmin Budaham · MIT licence
