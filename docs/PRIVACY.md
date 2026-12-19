# Zabayen privacy | خصوصية زباين

Last updated: 18 Dec 2026. Zabayen is a prototype for Tatweer Hackathon Edition 2.

## In short
- Buyers can browse and order **without an account**.
- Since 15 Dec 2026 the test data is saved in a **shared online database (Supabase)**, so it reaches other phones within seconds. While this is a prototype, the test data can be read by anyone with the app link, so **use fake names and mobiles only**.
- Your details go **only to the business you order from**.
- Buyers can **delete their account and details** any time (Profile, then Delete my account and data).

## What Zabayen collects and why
| What | When | Why | Who can see it |
|---|---|---|---|
| Name and mobile | When you order | So the business can confirm and prepare your order | That business (owner and its managers) and Zabayen admins |
| Emirate, area, address, how to contact you | Delivery orders only | To deliver your order | That business and Zabayen admins |
| Pickup location choice | Pickup orders only | So the business sends you its location the way you like | That business |
| Username and password | Only if you open an account | For My favourites, My orders and order again | Admins. Passwords are scrambled (SHA-256) and never kept as plain text |
| Saved businesses, products and festivals | Registered buyers | For My favourites; businesses see only the **number** of saves | You. Businesses see counts, not names |
| Profile photo, saved delivery address, cart | Optional, registered buyers | To show your picture, fill in checkout faster, and keep your cart | You; the address goes only to a business you order delivery from |
| Business logo and email | Optional, business owners | To show on the shop, QR cards and reports | Everyone sees the logo; the email only the owner and admins |
| Reasons for cancelling or returning | When an order is cancelled or returned | So the buyer and the business know why | That business, the buyer and admins |
| Birthday | Optional, buyers only | For a birthday greeting or gift | Only businesses you ordered from, and **only if you tick yes** in your profile |
| Business details, licence number, bank details | Business owners | To show the shop, check the Tajer licence, and make the payment QR card | Licence and bank details: the owner and Zabayen admins only |
| Festival details (organisers) and join requests (business owners) | When an organiser adds a festival, or a business asks to join one | So visitors know where and when, and the organiser can plan the stalls | Festival details: everyone. A join request (what the business sells, what it needs, note): that organiser, the business and Zabayen admins |

The Dhafra Zabayen Rewards (Version 11) is made from your own saves and orders; only you see it.

Zabayen does not use cookies for ads, and does not sell or share data.

## Feedback form | نموذج الرأي
- The form ([English](https://yasminbudaham.github.io/zabayen-showcase/feedback/?lang=en) · [العربية](https://yasminbudaham.github.io/zabayen-showcase/feedback/?lang=ar)) needs no sign-in and asks for **no name, mobile, email or ID**. Answers are used only for this hackathon project.
- **Filling it in for someone else**, for example an older family member: read the questions to them, ask if they agree, and write their answers, not yours.
- **Under 18:** please ask a parent or guardian before you answer. The project does not look for testers under 18.

- النموذج ([العربية](https://yasminbudaham.github.io/zabayen-showcase/feedback/?lang=ar) · [English](https://yasminbudaham.github.io/zabayen-showcase/feedback/?lang=en)) بدون تسجيل دخول، ولا يطلب **اسماً أو رقم هاتف أو بريداً أو رقم هوية**. تُستخدم الإجابات لمشروع الهاكاثون فقط.
- **إذا كنت تعبّئه عن شخص آخر**، مثل أحد كبار السن في العائلة: اقرأ له الأسئلة، واسأله إذا كان موافقاً، واكتب إجاباته هو لا إجاباتك.
- **أقل من 18 سنة:** اسأل ولي أمرك قبل أن تجيب. المشروع لا يبحث عن مختبرين أقل من 18 سنة.

## How long it is kept
- Prototype: until you delete it, or the browser data is cleared.
- With the shared database (on since 15 Dec): order details are kept as long as the business needs them for its records; buyers can delete their account any time, and old orders then keep only items and totals.

## Delete your data
- **Buyer account:** Profile, then **Delete my account and data**. Your account and saved businesses are deleted, and your past orders keep only the items and totals, without your name, mobile or address.
- **Order without an account, business or team accounts:** email Yasmin Budaham, the team lead (the address will be added here before any real data is collected) with your order number or username. Please don't put personal details in a public GitHub issue.

## The shared database (on since 15 Dec 2026)
The app uses it since Version 9 ([DATABASE_SETUP.md](DATABASE_SETUP.md)). While it is a prototype the test table can be read by anyone who has the app link, so **testers use fake names and mobiles only** and no real personal data is entered. Before any real data, Zabayen will use Supabase sign-in, in the region closest to the UAE, with rules so each person sees only what is listed above (see [DATABASE_PLAN.md](DATABASE_PLAN.md)). This page will be updated before any real data is collected.

## Contact
- Questions about the project: open an issue on this GitHub repository.
- Private questions and deletion requests: email Yasmin Budaham, the team lead (the address will be added here before any real data is collected)

This page is a plain-language summary for a prototype, not legal advice.

---

<div dir="rtl">

## بالعربي
آخر تحديث: 16 ديسمبر 2026. زباين نموذج أولي لهاكاثون تطوير، النسخة الثانية.

- يمكن الطلب **بدون حساب**.
- منذ 15 ديسمبر 2026 تُحفظ بيانات التجربة في **قاعدة بيانات مشتركة على الإنترنت (Supabase)** حتى تصل للأجهزة الأخرى خلال ثوانٍ. وبما أنه نموذج أولي، يمكن لأي شخص لديه رابط التطبيق قراءة بيانات التجربة، لذلك **استخدم أسماء وأرقام وهمية فقط**.
- بياناتك تذهب **فقط للمشروع الذي تطلب منه**.
- يمكن للمشتري **حذف حسابه وبياناته** في أي وقت (ملفي ثم حذف حسابي وبياناتي).

**ما نجمعه ولماذا:**
- **الاسم والجوال:** ليؤكد المشروع طلبك ويجهزه. يراها المشروع والمشرفون.
- **العنوان وطريقة التواصل:** لطلبات التوصيل فقط.
- **المشاريع المحفوظة:** المشروع يرى العدد فقط وليس الأسماء.
- **تاريخ الميلاد (اختياري):** لا يظهر للمشاريع التي طلبت منها إلا إذا وافقت في ملفك.
- **الرخصة والحساب البنكي لصاحب المشروع:** يراها صاحب المشروع والمشرفون فقط.

لا نبيع البيانات أو نشاركها.

**حذف بياناتك:** المشتري من صفحة ملفي. ولغير ذلك راسل ياسمين بودهام، قائدة الفريق (سيُضاف البريد هنا قبل جمع أي بيانات حقيقية) مع رقم الطلب، وليس في GitHub العام.

هذه الصفحة ملخص مبسط لنموذج أولي وليست استشارة قانونية.

</div>
