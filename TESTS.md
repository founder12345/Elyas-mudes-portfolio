# Production review

Tested locally with Node 24, Chromium 156, Playwright 1.66 and Lighthouse 13.9. The host was a local production Next.js server. No public deployment or messages to external contacts were made.

## Automated checks

- ESLint, TypeScript strict checking and the Next.js production build passed. All 18 content routes were statically generated. The root redirects to /en and unknown routes return 404.
- The browser suite uses the sitemap for coverage. It captures English and French home, work, about, experience, contact and four project pages in dark and light themes at widths of 390, 820 and 1440 pixels. That produces 108 full-page screenshots. Review combined thumbnail sheets with individual homepage screenshots for layout details.
- Link checks include internal page targets and fragment IDs. Direct HTTP GETs to Conditra’s home, Hacks and contact destinations returned 200. No unapproved social, demo or repository URLs are enabled.
- Keyboard checks include skip-link focus, Enter to open navigation, Escape to close and focus return. The suite also checks language selection and theme persistence. Browser testing used reduced motion. This does not constitute a manual screen reader or real-device audit.

## Lighthouse

Run the following command against the production server with CHROME_PATH set to your installed Chromium path. Add --preset=desktop for the desktop pass.

```sh
npx lighthouse http://localhost:3000/en --chrome-flags="--headless" --output=json --output-path=./audit.json
```

The initial mobile run during other test activity scored 55 for performance. The second pass scored 97 after reducing speculative route loading, serving responsive artwork and using Motion’s smaller animation API. These runs differ in system load and do not isolate the effect of any individual change. The final pass also preserves the terrain aspect ratio.

| Final English homepage audit | Performance | Accessibility | Best practices | SEO | LCP | Blocking time | Layout shift |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 95 | 100 | 100 | 100 | 2.2 s | 220 ms | 0 |
| Desktop | 99 | 100 | 100 | 100 | 0.9 s | 40 ms | 0 |

These are single local lab runs on the English homepage. They do not predict production field performance or score other pages. Lighthouse still identifies framework JavaScript and image compression opportunities.
