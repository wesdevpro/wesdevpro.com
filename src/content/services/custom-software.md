---
title: Custom Software
headline: Custom Software for Small Businesses
summary: "Internal tools, customer portals, and automations for the jobs off-the-shelf software handles badly. Repairs and rebuilds of older systems, too."
seoTitle: Custom Business Software for Small Businesses
whoFor: "For businesses that have outgrown spreadsheets and email threads, or that pay for several tools when one built for the job would do."
includes:
  - "A written scope that says what the software will do, what it won't do, and what it costs"
  - "A web application your team uses in a browser"
  - "Automated tests on the parts that handle money, customer data, or anything else that must not break"
  - "The source code, accounts, and documentation listed in the scope, passed to you at handover"
excludes:
  - "Fees for any third-party services the software depends on"
  - "Native iOS or Android apps"
priceFactors: "The number of systems involved, the amount of old data to move, and how much has to be custom."
faq:
  - question: "Will I be locked in to working with you?"
    answer: "No. At handover you get the code, the documentation, and the accounts listed in the scope. The software is built on widely used technology, so another developer can take over. If you want me to look after it instead, maintenance is optional and agreed in writing."
  - question: "How do you handle AI and sensitive business data?"
    answer: "I only send data to an AI service when the task needs it, and I choose providers whose terms say they don't train on your data. Sensitive fields can be stripped out or kept on your own systems. Someone on your team approves what the AI writes before it goes to a customer or into your books."
relatedWork:
  - /work/buefy
order: 1
---

## Check Whether You Can Buy It First

Buying is usually cheaper than building, so I look for a product that already does the job first. If one fits, I'll tell you to buy it.

Building makes sense when the products you can buy:

- force your team into a worse way of working
- cost more over a few years than a build would
- can't connect to the systems you already run

## What Can Be Built

At my day job I build internal tools, both the screens people use and the systems behind them. These are examples of what can be built for you, not client projects.

**Job tracking.** A small tool records each request, assigns it, and shows its status. It replaces the whiteboard, or the spreadsheet only one person understands.

**A customer portal.** Customers log in to see their quotes, invoices, or project updates instead of calling to ask.

**Document processing.** Software reads incoming invoices or forms and fills in a draft record. Someone on your team approves it before it reaches the books. You can [estimate the time this would save](/services/systems-integration#workflow-examples).

**Replacing an old system.** The current system is mapped first, then repaired or rebuilt in documented code. The new version keeps what the business depends on and drops the parts nobody uses.

## Fixing Software Other People Depend On

I'm the lead maintainer of Buefy, a free library of interface parts that developers use in their own applications. When something breaks there, it breaks in other people's products.

One recent bug could freeze every dialog on a page until the visitor reloaded it. [The fix, on GitHub](https://github.com/buefy/buefy/pull/4442), was a few lines. I added three tests that fail without it, so the same bug can't come back unnoticed.

You can read more [about my work on Buefy](/work/buefy), including who else built it.

<!-- TODO(wesley): set a starting price anchor once decided, then add
     startingPrice to the frontmatter above. -->
