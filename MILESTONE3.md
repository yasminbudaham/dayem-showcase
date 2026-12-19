# Milestone 3: Working core | Zabayen - Min Al Dhafra | زباين - من الظفرة

Tatweer Hackathon Edition 2 · Track 2: Community · Team Nakhla (Yasmin Budaham)

**Result: Passed** (announced 16 Dec 2026). Submitted 15 Dec; this page shows what was tested and what changed.  
**النتيجة: اجتازت** (أُعلنت 16 ديسمبر 2026).

**Live demo:** https://yasminbudaham.github.io/zabayen-showcase/
*Zabayen was called Dayem until 13 Dec 2026.*

**Video of it working:** [demo video](https://yasminbudaham.github.io/zabayen-showcase/docs/videos.html?only=demo) and [how-to videos for each user](https://yasminbudaham.github.io/zabayen-showcase/docs/videos.html?only=how), both play in the browser.
**Repository:** this repository

## What the working core does today
- Each home business gets a QR card for its festival stall; buyers scan it and see the shop, products, prices and discounts.
- Buyers order with delivery or pickup, without an account, and track the order: sent, confirmed, ready or on the way, delivered.
- Registered buyers save businesses, see My orders and order again in one tap; optional birthday, shared only if they agree.
- Business owners manage products (photos, discounts, in stock or out of stock), orders, customers (repeat buyers, loyalty, birthdays), reports with Excel download, events and managers.
- Festivals and markets: festival organisers add festivals (dates, hours, place, map); owners ask to join and organisers accept; visitors see which businesses are at each festival, get directions and add it to their calendar.
- Admins approve businesses after checking the licence, and manage people and access. English and Arabic on phone, tablet and laptop.

## Simulation note
The businesses in the demo are test examples. Testers used fake names and details. The festivals are real (real names and dates, with sources) but not registered with Zabayen; one made-up test event shows the organiser flow. Areas are real Al Dhafra places. Since 15 Dec all data is saved in a shared online database (Supabase), so an order placed on one phone reaches the owner on other devices. Product photos in the example shops are AI concept pictures.

## Who tested it
Real people outside the team used the working core themselves. Roles only, no names, shared with their consent. Full log: [docs/evidence-log.csv](docs/evidence-log.csv).

| Tester | Role | Date | How | What they did | What happened | What they said |
|---|---|---|---|---|---|---|
| A | Buyer, no account (friend) | 15&nbsp;Dec | Remotely, live link | Opened a test shop as a visitor, ordered a product with fake contact details, got ZB-1061 | The order reached the shared database and the owner's side | Liked that ordering is fast: it asks only for contact details, not every detail of the address |
| B | Home business owner (friend) | 15&nbsp;Dec | Remotely, live link | Registered a test home business (Liwa Golden Dates) and added 1 product without photos; also tried the buyer side | The registration reached the admin and waits for approval | Liked the idea; the buyer side is perfect and quick. Noticed no visible rules for password strength or username length, and the business sign-up form feels a little long for the fast style. Signing in with an account that does not exist seemed to do nothing (the message is only a short pop-up at the top) |

Both testers used fake details and agreed that their words can be used without their names or numbers.

### Testing after Milestone 3
| Tester | Role | Date | How | What they did | What they said | What we changed |
|---|---|---|---|---|---|---|
| C | Tester (role to be added) | 17&nbsp;Dec | Remotely, phone view on a laptop (docs/phone.html) | Placed a test order and got ZB-1063 | Sign in and sign up are only on the first page; on other pages they had to go back to the first page to sign in | Version 14: a Sign in button at the top of every page, in Zabayen and Dirtna |
| D | Buyer, no account (role to be added) | 17&nbsp;Dec | Remotely, scanned the QR card of the Bait Al Luqaimat test shop | Ordered 2 products for pickup and got ZB-1062 | Did not like Google Maps opening by itself after choosing pickup; because it opened, she missed the next steps, like sending the order on WhatsApp | Version 14: the map never opens by itself; the order page has Google Maps and Apple Maps links |
| E | Buyer (role to be added) | 19&nbsp;Dec | Remotely, live link | Placed a test order and got ZB-1066 | Asked for a way to be told when a sold-out item is back | Version 17.1: **Remind me when available** on sold-out items, by WhatsApp or email (the message itself is phase 2) |

**Feedback form numbers** (each tester's answers in the online form): A FB-MXUP8CZWVW28 · B FB-MXUPBAO2AX4N · C FB-MXUPD2EGYJ8L · D FB-MXUPEOPYJ8KJ · E FB-MXUPV2CYSML1. Also in [docs/evidence-log.csv](docs/evidence-log.csv).


**Testing:** the first tests took place on 15 Dec 2026, with feedback given by WhatsApp. The online feedback form was added after that, so those answers are copied into the form by the team from 16 Dec. Testing is still going on: new testers fill in the form themselves. [docs/evidence-log.csv](docs/evidence-log.csv) shows which, for each answer.

## What we learned
- A short checkout that asks only for contact details is what a festival buyer wants, so we keep it.
- Business owners want sign-up to be as quick as buying, and want to see the username and password rules before they type.

## What we changed because of testing
- No change needed: tester A confirmed the short checkout works as planned (contact details only, address only for delivery).
- Planned from tester B: show the username and password rules on the sign-up form, require a stronger password, make the business sign-up shorter (only name, area and WhatsApp first; the rest later), and show sign-in errors on the form itself, not only as a short pop-up.
