<!--
DRAFT, NOT PUBLISHED. Publish only after the manual QA matrix in docs/QA_REPORT.md
(sections 3 and 4) has been run, and replace the "Known Limitations" list with
what that run actually found. Don't claim conformance that wasn't tested.
Proposed route: /accessibility, linked from the footer next to Privacy.
-->

# Accessibility

Last reviewed [[DATE OF QA RUN]]

I want this site to work for everyone, including people who use a keyboard, a screen reader, zoom, or reduced-motion settings.

## What I Aim For

The target is the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. Every build is checked automatically for page language, page titles, a single main heading, and text alternatives on images. I also test the site by hand with a keyboard and a screen reader ([[NVDA with Firefox / VoiceOver with Safari]]) in both light and dark themes.

## What's in Place

- A "Skip to content" link, and a visible focus outline on everything you can tab to.
- One main heading per page, with headings in order.
- Labelled form fields. Errors are announced, and focus moves to them.
- Text alternatives for meaningful images. Decorative images are hidden from screen readers.
- Light and dark themes that follow your system setting.
- Animations turn off when your system asks for reduced motion.

## Known Limitations

[[LIST WHAT THE QA RUN FOUND, OR WRITE "None known as of the last review."]]

## Tell Me About a Problem

If something on this site is hard to use, email wes@wesdevpro.com with the page and what happened. I'll reply and work on a fix, and I can send you the information in another format in the meantime.
