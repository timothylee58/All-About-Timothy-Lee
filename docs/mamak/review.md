# Midnight Mamak release check

Tested 27 December 2026 using the local production build. The Cloudflare Worker was built locally. Publishing was outside this change.

## Visual checks

[Desktop at 1280 px](desktop.jpg) · [Tablet at 768 px](tablet.jpg) · [Phone at 390 px](phone.jpg) · [Small phone at 320 px](phone-small.jpg)

The final homepage passed checks at 16 viewport sizes, including 667 × 375 and 844 × 390 in landscape. All five destinations, the greeting and the main illustrated targets stayed in view. The scene retained its original lettering, and Merdeka 118 replaced the water tower. At narrower landscape sizes, the lettering moves clear of the tower and table.

## Behaviour

| Check | Result |
| --- | --- |
| Next.js production build, TypeScript, ESLint and OpenNext Worker bundle | Passed |
| Legacy navigation | /space returned 308 to /. The previous project hash reached /projects and the contribution bookmark reached the chart. |
| Desktop Chromium, desktop Firefox and touch WebKit | Passed the five text links, six matching illustrated objects, return navigation and section controls |
| Receipts | All nine projects navigable. Chromium drag, text download and reprint passed. |
| Journey | Five stops. The EasyEat and Oddle stops showed their overlapping roles. |
| Scrapbook | Next and previous spreads, stamp, reload and remove passed. Project entries and approved event registrations are distinguished. |
| After hours | Cat, fan, three table orders and restart passed |
| Contact | Eight public links rendered. The clipboard and vCard download were tested in Chromium. No messages were sent. |
| Reduced motion and script-free access | Firefox and touch WebKit used reduced motion. With JavaScript off, Chromium reached all nine projects through the full reading link and displayed a working email link. |
| Accessibility scan | axe-core reported zero violations for the tested WCAG A and AA rules at 320 and 1280 px across the seven page views. Ink on paper has a nominal 10.0:1 contrast ratio, with 5.8:1 for the muted ink. Automated checks do not establish full conformance. |
| Design lint | 100/100 on the scene and the app routes, zero banned patterns and zero warnings |
| Static assets | The packaged exclusion rules ignore the seven retired image copies in the synced local folder. No legacy artwork requests occurred during the interaction tests. |

## Design review

- The subject is a late-night mamak table. Work comes out of its printer, and the same ink and paper carry the résumé. Removing the pictures still leaves a named menu, real route links, project evidence, a chronology and direct contact information.
- [Zara Zhang](https://zara.pomelo.app/lamp/) informed the link between navigation and illustration. [Adith Narein](https://onepagelove.com/adith-narein) informed the use of a physical object for contact. The lamp, console, postcard, their colours and their artwork were excluded to keep the scene specific to Timothy. See [research notes](research-notes.md) for the other examples.
- The forest-green scene, elevated train, teh tarik and roti come from the chosen mockup. Neither an engineering résumé nor a rejection of typical technology branding would have supplied these details.
- The strongest initial cue is the painted highlight behind Things I’ve built. The ordinary links give hurried readers a direct path. The main compromise is that the rain and pause controls reward exploration, with no visible legend on the resting scene.
- The interface uses short menu labels, actual project names and evidence from the portfolio data. Luma links record registrations only. Stamps are a visitor interaction and do not attest to attendance.
- Empty, disabled and failure states cover an empty tray, a complete order, unavailable clipboard access and unavailable GitHub data. The local menu requires no loading form. GitHub’s live chart has a loading message and labels sample data if the fetch fails.

Self-review under the anti-slop-design rubric gives direction 10, hierarchy 9, restraint 9, realness 9 and craft 9, for **46/50**. Phone coverage used emulated viewports. Physical handsets were outside the test setup.
