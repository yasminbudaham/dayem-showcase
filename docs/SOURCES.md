# Sources | المصادر

Every outside fact used in Zabayen's proposal, README and pitch, with its link. Checked 17 December 2026.

## In numbers | بالأرقام
In numbers: more than 700,000 people visited Liwa International Festival 2026 in 23 days ([Abu Dhabi Media Office](https://www.mediaoffice.abudhabi/en/arts-culture/liwa-international-festival-2026-liwa-2026-highlights-al-dhafra-region-as-leading-winter-tourism-destination-in-abu-dhabi/)), and new home-business (Mobdea) licences in Abu Dhabi rose 15% in Q1 2026 ([Gulf News](https://gulfnews.com/business/economy/abu-dhabi-new-business-licences-jump-21-in-first-quarter-of-2026-1.500582677)).

| Source | What it supports | Used in |
|---|---|---|
| [Abu Dhabi Media Office: Liwa International Festival 2026 highlights](https://www.mediaoffice.abudhabi/en/arts-culture/liwa-international-festival-2026-liwa-2026-highlights-al-dhafra-region-as-leading-winter-tourism-destination-in-abu-dhabi/) | 700,000+ visitors in 23 days (12 Dec 2025 to 3 Jan 2026) | README "At a glance" and "In numbers", pitch deck slide 2, final post |
| [Gulf News: Abu Dhabi new business licences, Q1 2026](https://gulfnews.com/business/economy/abu-dhabi-new-business-licences-jump-21-in-first-quarter-of-2026-1.500582677) | New home-business (Mobdea) licences up 15% in Q1 2026 | README "In numbers", pitch deck slide 2 |

## Selling online and home businesses
| Source | What it supports |
|---|---|
| [UAE government portal: Tajer Abu Dhabi e-commerce licence](https://u.ae/en/information-and-services/business/ecommerce/tajer-abu-dhabi) | The licence that lets people sell online and on social media in Abu Dhabi |
| [Gulf News: how to apply for the Tajer licence through TAMM](https://gulfnews.com/living-in-uae/ask-us/abu-dhabi-want-to-sell-products-online-or-on-social-media-here-is-how-to-apply-for-the-tajer-ecommerce-licence-1.1666949239326) | Business owners apply for it on TAMM |
| [Khaleej Times: fines for selling without a licence on social media](https://khaleejtimes.com/uae/up-to-dh500000-fine-for-selling-without-licence-on-social-media-in-uae?amp=1) | Why the admin approval step should check a business owner's licence |
| [Gulf News: Emirati-run home businesses and support programmes](https://gulfnews.com/uae-success-stories/emirati-run-home-businesses-soar-force-behind-these-5-uae-startups-1.500271351) | Tajer licence, Khalifa Fund and the growth of home businesses |

## Real festival names and dates in the app (added 14 Dec)
These festivals are not registered with Zabayen and are not partners. The home businesses shown at them in the app are test data.

| Festival | Dates | Source |
|---|---|---|
| Liwa International Festival 2027 | 11 Dec 2026 - 2 Jan 2027 | [WAM](https://www.wam.ae/en/article/c2szuiq-liwa-international-festival-2027-take-place-dhafra) · [official website](https://liwainternationalfestival.ae) |
| Al Dhafra Festival (20th edition) | 27 Oct 2026 - 13 Jan 2027 (Madinat Zayed finale 12 - 19 Dec) | [WAM](https://www.wam.ae/en/article/c132qw2-under-patronage-uae-president-20th-dhafra-festival) |
| Sheikh Zayed Festival 2026/2027 | 30 Oct 2026 - 14 Mar 2027 | [WAM](https://www.wam.ae/en/article/c2ajes6) · [official website](https://zayedfestival.ae) |
| Mother of the Nation Festival - Al Dhafra | 28 Nov - 2 Dec 2026 | [Khaleej Times](https://www.khaleejtimes.com/uae/abu-dhabi-motn-festival-2026-new-season) |
| Liwa Dates Festival (22nd edition) | 14 - 23 Jul 2026 | [Abu Dhabi Media Office](https://www.mediaoffice.abudhabi/en/arts-culture/22nd-liwa-dates-festival-attracts-record-breaking-participation-and-visitor-numbers/) |
| Liwa International Festival 2026 | 12 Dec 2025 - 3 Jan 2026 | [Zawya](https://www.zawya.com/en/business/travel-and-tourism/liwa-international-festival-2026-welcomes-over-700-000-visitors-ljiu2d4o) |

## Festivals and productive families
| Source | What it supports |
|---|---|
| [Gulf News: Al Dhafra Camel Festival traditional souq for families](https://gulfnews.com/amp/story/entertainment%2Farts-culture%2Fal-dhafra-camel-festival-helps-bring-past-to-life-1.21811) | Families from the region sell home-made products at the festival souq |
| [Khaleej Times: Mirfa festival, families selling handicrafts](https://khaleejtimes.com/article/abu-dhabis-mirfa-comes-alive-with-watersports-festival?amp=1) | Festivals in Al Dhafra support local sellers' income |
| [Abu Dhabi Media Office: traditional food festival for productive families](https://www.mediaoffice.abudhabi/en/environment/traditional-food-festival-for-productive-families-attracts-20000-visitors/) | Festivals give families free stalls to sell directly to the public |

## Hackathon
- [Tatweer Hackathon](https://tatweerhackathon.com)

## Software
- QR codes: `vendor/qrcode.js` by Kazuhiko Arase (MIT licence)

## AI tools used
| AI tool | What it was used for | How it was checked |
|---|---|---|
| Claude (Anthropic), https://claude.ai | Help with code, texts in English and Arabic, tests, documents, research and the demo videos | Every result was read, tried and approved by Yasmin before upload |
| ChatGPT (images) and Canva | The logo and icons (made for this project), and the example product photos in the test businesses (marked "AI photo") | Labelled; no real people, faces or car plates |

## Tools and services used to build it
| What | Used for | Link |
|---|---|---|
| GitHub and GitHub Pages | Code and the free live website | https://pages.github.com |
| Supabase (free plan) | Shared database from Version 7 (switched on in `config.js`) | https://supabase.com/docs/guides/api |
| PostgREST | How the app reads and writes the database with plain web requests | https://docs.postgrest.org |
| Fonts: El Messiri and Tajawal (SIL Open Font Licence), Times New Roman | Arabic headings and text; English text | https://fonts.google.com/specimen/El+Messiri · https://fonts.google.com/specimen/Tajawal |
| Web App Manifest and service worker | Add to Home Screen and offline use | https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps |
| BarcodeDetector (browser QR reader) | Scanning the QR card with the camera | https://developer.mozilla.org/en-US/docs/Web/API/BarcodeDetector |
| Playwright with Chrome | Automatic tests, screenshots and the demo videos | https://playwright.dev |
| FFmpeg | Making the demo and how-to videos | https://ffmpeg.org |
| LibreOffice and the docx library | Proposal and guide documents (Word and PDF) | https://www.libreoffice.org · https://docx.js.org |
| Claude (Anthropic) | AI help with code, texts, tests and documents; every result checked by Yasmin | https://claude.ai |
| ChatGPT (images) and Canva | The logo and icons (made for this project) | - |

- Order messages phase 2 idea: [PHASE2_MESSAGES.md](PHASE2_MESSAGES.md)
