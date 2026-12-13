# Festival organiser

[All flows](README.md) · [Main README](../../README.md)

**Account:** Join as Festival organiser (festival or organisation name). An admin approves. Demo: organiser / Fest@2026.

## Flow
```mermaid
flowchart LR
  A[Sign in] --> B[Add festival: name, place, dates, hours, map] --> C[Visitors and businesses see it] --> D[Business asks to join] --> E{Accept?} -->|Yes| F[Business shows on the festival page]
  E -->|No| G[Declined]
```

## What they can see
- Their festivals, with how many businesses joined and how many are waiting
- Each join request: business, what they will sell, what they need (table, stall, electricity), which days, note

## What they can do
- Add a festival or market: names in English and Arabic, place, emirate, start and end dates, opening hours, stalls, Google Maps link, optional own registration form
- Accept or decline businesses; message them on WhatsApp
- Open or close registration

**Limits:** Cannot change businesses, orders or other organisers' festivals.

![Festival organiser: requests](../organiser.jpg)
