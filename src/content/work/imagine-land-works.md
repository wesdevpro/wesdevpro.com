---
name: Imagine Land Works
description: "A website for a land-clearing and site-prep company in Lakeland, Florida, with a price estimator, a ZIP code check, and a page for each service and each main town."
client: "Imagine Land Works"
sector: "land clearing and site prep"
tags: ["client-work", "website", "small-business"]
liveUrl: "https://imaginelandworks.com"
coverImage: "/images/work/imagine-land-works/home.webp"
coverAlt: "Home page of the Imagine Land Works website, with an excavator illustration and a Request an Estimate button."
stack: ["Astro", "Tailwind CSS", "Netlify"]
date: "2026-05-27"
dateVerified: true
order: 1
---

<!--
TODO(wesley), still to supply:
- anything the owner asked for that shaped the site, in their words
- a testimonial, only if a real one exists, in the testimonial frontmatter
- measured traffic or inquiry figures, dated, for Results
Everything below was checked against the live site on 2026-12-30. The pictures
were taken on 2026-12-24 and show the estimator before its wording changed.
stack: read from the live site and its source, 2026-12-24; checked again
2026-12-30.
date: production certificate and DNS change, from public records.
-->

## The Problem

Imagine Land Works is an insured land-clearing and site-prep company in Lakeland, Florida. It needed a website that looked credible and that people could find when they searched for a crew.

Land work is also hard to price from a distance. The company's own cost guide calls price one of the first questions property owners ask, and one of the hardest to answer with a single number. The amount of land, the trees on it, and how easily equipment can reach it all change the answer.

## A Rough Price Before the Phone Call

The home page has a price estimator. A visitor picks one of nine services and, if the job depends on area, sets the lot size on a slider that runs from a quarter acre to more than ten acres.

Land clearing, forestry mulching, and bush hogging show a price range for lots up to ten acres, and it updates as the slider moves. For larger lots and the other six services, the estimator says what the price depends on and suggests a custom estimate instead.

::case-figure
---
src: /images/work/imagine-land-works/estimator.webp
alt: "Price estimator set to land clearing on a 2 acre lot, showing an estimated range of $9,000 to $16,000."
caption: "The estimator set to land clearing on two acres, on December 24, 2026. It called the figure a ballpark and said what could change it. The wording has been updated since."
width: 1280
height: 920
---
::

It shows a range because a single figure would promise too much. The note under it says the figures are planning estimates, not a quote, and the button leads to a request for a free estimate.

## Do You Work in My Area?

The company covers Lakeland and the towns around it. A visitor can type a ZIP code and get an answer right away. If the company works there, the answer links to the page for that town.

::case-figure
---
src: /images/work/imagine-land-works/zip-check.webp
alt: "ZIP code check for 33801, answering: Yes, we serve Lakeland. View local services."
caption: "The ZIP code check, answering for a Lakeland address."
width: 980
height: 704
---
::

## Pages for Each Service and Town

Each of the nine services has its own page covering what is included and how the job runs. The land clearing, forestry mulching, and bush hogging pages also give typical costs. Each main town has a page too. Someone searching for pond cleaning or for a crew in Winter Haven can land on a page about exactly that.

Longer guides answer questions that come up before a job starts, such as what clearing costs, when a permit is needed, and which mistakes to avoid when preparing land for a house.

Quote requests go through Jobber, a service that field crews use to manage jobs. The request form is built into the site, with a phone number beside it for people who would rather call.

## Results

The site launched in May 2026, and I added the estimator and the ZIP code check in July. It is live at [imaginelandworks.com](https://imaginelandworks.com). I haven't collected traffic or inquiry figures for it, so I can't tell you how much work it has brought in.
