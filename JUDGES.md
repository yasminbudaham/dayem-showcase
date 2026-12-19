# Zabayen - Min Al Dhafra | زباين: proof for the judges

Everything the judges need in one place: what works, how it works, how to run it, what is new, and what is real.
Track 2 (Community) · Team Nakhla · Version 17.1 (19 Dec 2026)

## 1. Try it in 2 minutes
**Live app:** https://yasminbudaham.github.io/zabayen-showcase/ (any phone or laptop, no install, English and Arabic)
**Demo video:** https://yasminbudaham.github.io/zabayen-showcase/docs/videos.html?only=demo
**Pitch deck:** https://yasminbudaham.github.io/zabayen-showcase/docs/deck.html (English and Arabic)
**Phone view on a laptop:** https://yasminbudaham.github.io/zabayen-showcase/docs/phone.html

| Try this | How | What you should see |
|---|---|---|
| Order as a buyer (no account) | Open a shop, add a product, check out with a test name and a mobile like 050 123 4567 | A **ZB-** order number that stays on screen, with Copy |
| Track an order | Tap **Track**, type one of the numbers below | The order steps |
| Buyer with an account | Sign in **fatima / Buyer@2026** | My favourites, My orders, the Zabayen Rewards (stamps) |
| Sold out item | Open **Bint Al Sadu** (Sadu tote bag is sold out), tap **Remind me when available**, choose WhatsApp or email | It saves your choice; the owner sees how many are waiting (sending the message is phase 2) |
| Home business owner | Sign in **umsaeed / Dates@2026** | My business: confirm orders, products, QR cards, customers, reports |
| Festival organiser | Sign in **organiser / Fest@2026** | Add festivals, accept businesses |
| Admin | Sign in **admin / Admin@2026** | Approve businesses, people and access |

**Order numbers to try in Track** (sample data, always there):

| Type this | You will see |
|---|---|
| `1019` | Ready for pickup or delivery |
| `1001` | Done (delivered) |
| `1057` | The buyer asked to return it |
| `1054` | Returned |
| `1055` | Cancelled |
| `12` or `10615` or `9999` | A clear message: too short, too long, or not found |

All accounts: [docs/TRY_THE_DEMO.md](docs/TRY_THE_DEMO.md)

## 2. What is real and what is sample
| Part | Live or sample |
|---|---|
| The app, shops, cart, checkout, order tracking, owner dashboard, QR cards, festivals | **Live and working** on GitHub Pages |
| Shared database | **Live** (Supabase, free plan) since 15 Dec 2026: an order reaches the owner within about 20 seconds |
| Businesses, products, orders and customers in the demo | **Sample (test) data**, labelled in the app. Product photos are AI pictures. Real festivals listed are not registered with Zabayen |
| QR cards | **Real, printable** from the owner's page; not yet used at a real stall (pilot plan) |
| Testers | **Real people** (5 testers, 15 to 19 Dec), logged by code in [docs/evidence-log.csv](docs/evidence-log.csv); see [MILESTONE3.md](MILESTONE3.md) |
| Partnership | **None claimed.** No local business or entity has signed or confirmed working with us yet |
| Alerts when the app is closed, SMS, sign in with Google | **Planned**, not built ([docs/PHASE2_MESSAGES.md](docs/PHASE2_MESSAGES.md), pilot plan in the README) |

## 3. How it works
![How an order moves](docs/zabayen-flow.png)

**Data flow:** buyer scans the QR card at a festival stall → saves the shop → orders (pickup or delivery) → shared database (`items` table) → the owner confirms → ready → delivered or picked up → the buyer tracks it with the ZB- number and gets a Zabayen Rewards stamp.

**Data structure (prototype):** one Supabase table, `items`. Each row is one record (a business with its products, an order, an account, a festival) with its details as JSON. An order keeps: `code` (ZB-1061), `biz`, `items` (product, quantity, price), `total`, `method` (pickup or delivery), `status`, the buyer's name and mobile, and the history of changes. The full table design for the pilot: [docs/DATABASE_PLAN.md](docs/DATABASE_PLAN.md). 

**Flows by type of user** (what each user can see and do):
- [Guest buyer (no account)](docs/flows/guest-buyer.md)
- [Registered buyer](docs/flows/registered-buyer.md)
- [Business owner](docs/flows/business-owner.md)
- [Business manager](docs/flows/business-manager.md)
- [Festival organiser](docs/flows/festival-organiser.md)
- [Admin](docs/flows/admin.md)
- [Support](docs/flows/support.md)

## 4. Technical notes
- Plain HTML, CSS and JavaScript. **No build step.** Main files: `index.html`, `app.js` (all pages), `data.js` (example businesses, festivals, demo accounts), `cloud.js` (shared database sync), `sw.js` (works offline after the first visit).
- **Run it:** open the live link, or download the repository and open `index.html` (or use VS Code Live Server). Without `config.js` keys it runs on the device only. Database setup: [docs/DATABASE_SETUP.md](docs/DATABASE_SETUP.md).
- **Sync:** `cloud.js` sends a change about 1 second after saving and checks for new records every 20 seconds.
- **Checks:** checkout checks every field (required, UAE mobile format, full address) and says what is missing next to the field. More: [docs/TECHNICAL.md](docs/TECHNICAL.md) and [docs/PRIVACY.md](docs/PRIVACY.md).

## 5. What is new, and where to see it
| What is new | See it in the app | See it in the code |
|---|---|---|
| The shop **starts at the festival stall**: one QR card turns a festival visitor into a buyer who orders again after the festival ends | Sign in as umsaeed → QR cards | `app.js`: `qrCards()`, `qrCard()` |
| **Order with no account**, then track with a ZB- number | Order from any shop, then Track | `app.js`: `placeOrder()`, `makeOrder()`, `trackFind()` |
| **Zabayen Rewards**: stamps for buying from Al Dhafra home businesses | Sign in as fatima → Zabayen Rewards | `app.js`: `khatm()` |
| **Festivals in one place**: organisers accept businesses, buyers find them during and after | Home → Festivals | `app.js`: `festHome()` |

How it differs from Instagram, WhatsApp Business and delivery apps: README section [How Zabayen fits with what already exists](README.md#how-zabayen-fits-with-what-already-exists).

## 6. History of the work
The work was built step by step from 5 Dec to 19 Dec 2026: every version is listed in [docs/CHANGES.md](docs/CHANGES.md), and the commit history of this repository shows each upload.
