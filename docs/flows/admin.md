# Admin

[All flows](README.md) · [Main README](../../README.md)

**Account:** Another admin approves. Demo: admin / Admin@2026, support / Support@2026.

## Flow
```mermaid
flowchart LR
  A[Sign in] --> B[Businesses waiting] --> C{Licence OK?} -->|Yes| D[Approve: shop is live]
  C -->|No| E[Keep waiting / refuse]
```

## What they can see
- All businesses, people and orders

## What they can do
- Approve a business after checking the licence
- Approve, stop or turn on accounts; add managers and admins

**Limits:** Cannot change their own access.

![Admin](../admin.jpg)
