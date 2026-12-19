# Zabayen database plan | خطة قاعدة البيانات

> **Status (16 Dec 2026):** the shared Supabase database has been **on since 15 Dec 2026**, built the simple way for the prototype (see the table below and [DATABASE_SETUP.md](DATABASE_SETUP.md)). The tables further down are the **target design for the pilot** (phase 2), with Supabase sign-in and photo storage.

## The prototype today, and this plan
| | Prototype today (since 15 Dec) | This plan (pilot, phase 2) |
|---|---|---|
| Tables | **One table, `items`**: each record (one order, one business or one account) is one row, its details kept as JSON | Separate tables, as listed below |
| Accounts and passwords | The app's own accounts; passwords scrambled with SHA-256 before saving | Supabase sign-in (mobile, Google later); no passwords in the tables |
| Photos | Made smaller on the phone and saved inside the record | Supabase Storage (a private bucket) |
| Who can read | Anyone with the app link can read the **test** data, so testers use fake details only | Each person reads only what the security rules below allow |
| Sync | `cloud.js` sends changes about 1 second after saving and checks for new ones every 20 seconds | The same, or live updates |
| Added since this plan was written | Festivals and organiser requests, gifts and the gift tracker, favourites (products and festivals), carts, site settings, the Zabayen Rewards (worked out from saves and orders, no table), feedback form | To be added as tables in phase 2 |

Before 15 Dec the demo saved everything in the browser of each device. The plan was one shared online database (Supabase, free plan), so an order sent from a buyer's phone reaches the business owner's phone at once, and accounts work on any phone.

**Can it change later?** Yes. New columns and new tables can be added at any time without losing data. Renaming or deleting a column needs a small change in the app too, so the plan below already includes the fields the app will need soon (photos, discounts, loyalty, events, Google sign-in).

## The big picture
```
Buyer phone ──scan QR──▶ businesses + products ──order──▶ orders ──▶ Business owner / manager phone
     │                                                       │            (confirm, ready, delivered)
     ├──save (registered)──▶ saves ──▶ owner reports         └──▶ Buyer: track the order
     └──profile (optional birthday)──▶ customers list, loyalty, birthday messages
Admin laptop ──▶ approve businesses (licence checked), people and access, all orders
```

## Tables
### 1. `profiles` (one row per account)
| Field | Type | Example | Notes |
|---|---|---|---|
| id | uuid | from Supabase sign-in | Same id as the sign-in account (mobile, or Google later) |
| kind | text | buyer / owner / manager / admin | What they chose in "I am a" |
| full_name | text | Fatima Al Mansoori | |
| username | text, unique | fatima | |
| mobile | text | 05x xxx xxxx | |
| email | text | optional | Filled by Google sign-in later |
| dob | date | 1994-12-20 | Buyers only, **optional** |
| share_dob | boolean | true | Birthday shows to businesses only if true |
| contact_pref | text | whatsapp / call / sms / instagram | |
| emirate, area, address | text | Abu Dhabi (Al Dhafra), Madinat Zayed, Villa 8 | Saved delivery address, optional |
| position | text | Business support | Admins and managers |
| status | text | pending / active / stopped | |
| created_at | timestamp | | |

Passwords are **not** in this table. Supabase keeps them safely in its own sign-in system.

### 2. `businesses`
| Field | Type | Example | Notes |
|---|---|---|---|
| id | text | umsaeed | Used in the QR card link |
| owner_id | uuid | the owner's profile | |
| name_en, name_ar | text | Um Saeed Dates | |
| category | text | gifts / dates / food / sadu / oud / honey | |
| area | text | liwa / other | |
| about_en, about_ar | text | | |
| whatsapp | text | 9715xxxxxxxx | |
| socials | jsonb | [{"type":"instagram","url":"https://instagram.com/..."}, {"type":"tiktok",...}] | As many social media and website links as the business has, shown on the shop |
| address_en, address_ar, map_link | text | Liwa Village souq, row A | For pickup |
| delivery | boolean | true | |
| pickup | boolean | true | |
| licence_no | text | Tajer licence number | Seen only by admins |
| licence_checked | boolean | false | Admin ticks it before approval |
| approved | boolean | false | Shop shows to buyers only when true |
| loyalty_every | number | 5 | Every 5 orders a gift |
| loyalty_gift | text | Free date box | |
| bank_name, iban | text | | **Owner and admins only**. Used for the payment QR card |
| created_at | timestamp | | |

### 3. `business_team` (who can manage a business)
| Field | Type | Example |
|---|---|---|
| business_id | text | umsaeed |
| profile_id | uuid | Saeed |
| relation | text | Son of the owner / Team member |
| added_by | uuid | the owner or an admin |

### 4. `products`
| Field | Type | Example | Notes |
|---|---|---|---|
| id | uuid | | |
| business_id | text | umsaeed | |
| name_en, name_ar | text | Khalas dates 1 kg | |
| description | text | optional | |
| price | number | 45 | AED |
| photos | text list | up to 5 paths | Photos go to Storage |
| discount_pct | number | 10 | Optional |
| discount_first_n | number | 10 | Discount for the first N buyers, optional |
| discount_used | number | 3 | Counts up with each order. "Only 7 left" = first_n minus used |
| active | boolean | true | Hide without deleting |

### 5. `saves` (registered buyers only)
| Field | Type | Example |
|---|---|---|
| buyer_id | uuid | Fatima |
| business_id | text | umsaeed |
| saved_at | timestamp | |

This table gives the "buyers saved you" chart by day, week, month and year.

### 6. `orders`
| Field | Type | Example | Notes |
|---|---|---|---|
| code | text, unique | ZB-1023 | Automatically |
| business_id | text | umsaeed | |
| buyer_id | uuid or empty | | Empty for guest buyers |
| buyer_name, buyer_mobile | text | | |
| method | text | delivery / pickup | |
| contact_via | text | whatsapp / call | |
| emirate, area, address | text | | **Required for delivery** |
| location_share | text | google / apple / whatsapp / call | For pickup |
| subtotal, discount, total | number | 90, 9, 81 | AED, before and after the discount |
| status | text | new / confirmed / ready / done / cancelled | |
| created_at, updated_at | timestamp | | |

### 7. `order_items`
| Field | Type | Example |
|---|---|---|
| order_code | text | ZB-1023 |
| product_id | uuid | |
| name | text | Khalas dates 1 kg (copied, so old orders stay right if the product changes) |
| qty | number | 2 |
| unit_price | number | 40.50 |
| discounted | boolean | true |

### 8. `order_history`
| Field | Type | Example |
|---|---|---|
| order_code | text | ZB-1023 |
| status | text | ready |
| by_id | uuid | the owner or manager |
| at | timestamp | |

### 9. `events`
| Field | Type | Example |
|---|---|---|
| id | uuid | |
| business_id | text | luqaimat |
| title_en, title_ar | text | Fresh luqaimat made live |
| where_en, where_ar | text | Liwa Village souq, row B |
| starts_at, ends_at | timestamp | |

### Storage (photos)
A public bucket `products` (product photos can be seen by anyone) with one folder per business. Photos are made smaller on the phone before upload. Payment details are never saved as images.

## Who can see and do what (security rules)
| Who | businesses, products, events | orders | profiles | saves |
|---|---|---|---|---|
| Guest buyer | Read approved ones | Send a new order. Read **one** order with its code | None | None |
| Registered buyer | Read approved ones | Send, read their own | Read and edit their own | Add and remove their own |
| Business owner | Edit their own business, products, events, team | Read and update orders of their business | Their own. **Customers list:** name, mobile, number of orders, and birthday only if share_dob is true | Count of saves for their business |
| Business manager | Same as the owner for the business they manage, but can't remove the owner | Same as the owner | Their own | Counts |
| Admin | Read all, approve, licence check | Read all | Read all, approve, stop, add managers and admins | Counts |

Bank details are seen only by the owner and admins. Buyers' mobiles are seen only by the business they ordered from.

## What goes in and what comes out
**In:** sign-ups, business details, products with photos and discounts, orders with address or pickup choice, saves, status updates, events.
**Out:**
- Buyers: shops, products with prices before and after discounts, My favourites, My orders, order status.
- Business owners: new orders, customers (repeat buyers, loyalty due, birthdays within 30 days), reports (saves, orders and sales by day, week, month and year, top products), QR cards.
- Admins: businesses waiting for approval, people and access, all orders, totals.
- For the pitch: number of businesses, saves, orders, repeat buyers, sales per month.

## Steps to connect (when ready)
> The prototype was connected the simple way on 15 Dec: [DATABASE_SETUP.md](DATABASE_SETUP.md). These steps are for the pilot.

1. Create a Supabase project (region: closest to the UAE). The free plan allows 2 projects (one for Dirtna, one for Zabayen) and pauses a project after 7 days without use, so open it once a week.
2. Run the SQL that creates the tables above and the security rules.
3. Put **only** the Project URL and the publishable (anon) key in the app. Never put the database password or the service_role key in GitHub.
4. Turn on sign-in with mobile (and Google later).
5. Move the example businesses and demo accounts into the database.
6. Test on two phones: order from one, see it on the other.

---

<div dir="rtl">

## بالعربي
اليوم تُحفظ البيانات في متصفح كل جهاز. الخطوة التالية قاعدة بيانات واحدة على الإنترنت (Supabase) حتى يصل الطلب من جوال المشتري إلى صاحب المشروع مباشرة.

**هل يمكن التغيير لاحقاً؟** نعم، يمكن إضافة أعمدة وجداول في أي وقت بدون فقدان البيانات.

- **profiles:** حساب لكل شخص: النوع (مشتري، صاحب مشروع، مدير حساب، مشرف)، الاسم، الجوال، تاريخ الميلاد (اختياري، ويظهر للمشاريع فقط بموافقة المشتري)، العنوان.
- **businesses:** المشروع: الاسم، الفئة، واتساب، إنستغرام، عنوان الاستلام، رخصة تاجر (للمشرف فقط)، الموافقة، الولاء، الحساب البنكي (لصاحب المشروع والمشرف فقط).
- **business_team:** من يدير حساب المشروع وصلته بصاحبه.
- **products:** المنتجات: السعر، حتى 5 صور، الخصم والعدد المتبقي.
- **saves:** المشاريع المحفوظة للمشتري المسجّل، ومنها تقرير "حفظك المشترون".
- **orders و order_items و order_history:** الطلب، طريقة الاستلام أو التوصيل والعنوان، المبلغ قبل وبعد الخصم، والحالة بكل خطوة.
- **events:** فعاليات البسطات.

**الصلاحيات:** الضيف يطلب ويتابع طلباً واحداً برقمه، المشتري المسجّل يرى طلباته ومشاريعه، صاحب المشروع ومدير الحساب يريان طلبات مشروعهما وزبائنه، المشرف يرى كل شيء.

</div>
