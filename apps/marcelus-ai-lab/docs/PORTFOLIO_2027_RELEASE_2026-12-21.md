# Portfolio 2027 — lighter pages, real project previews (21 December 2026)

## What changed

**Speed**
- The 2,060-entry Prometeus Library catalogue loads only on the Library page. It used to be bundled into every Italian and Spanish page.
- The header is rendered on the server. Only the menu toggle, the current-page marker and the language switch run in the browser.
- In Italian and Spanish, the Lab, Library, project-detail and case-detail pages have their own routes under `app/[locale]/`. Their interactive demos no longer load on the Home or other pages.
- Metadata and the list of routes are shared in `app/[locale]/localized-routes.ts`, which imports only data.
- Script per Italian Home: from 957 KB to 460 KB, before compression. The average across all 82 exported pages went from 805 KB to 497 KB. Every page keeps the same text, links, metadata and sitemap; this was checked by comparing the two builds.

**Design**
- The Home H1 now introduces Marcelo Fernandez (`homeIntro`), with two actions: Projects and Contact. RISTO-LAB stays the first project, as decided on 5 December; its title is now an H2.
- Every project card shows a real screenshot of the published site. The images are WebP, captured on 21 December 2026 from a 1,280 × 800 window, in 640 and 1,200 px versions, and lazy-loaded except the RISTO-LAB one. To refresh them, take new screenshots of the live sites. They are decorative (`alt=""`): the text on each card names the project.
- The RISTO-LAB steps sit in a row under the featured project on desktop and stack on phone. Buttons are full width on phone.
- Header, contact strip and footer text are at least 13 px. Footer links have 44 px tap targets.

## What did not change

- Copy, translations, legal pages and the CV.
- The five-project selection and its order, the colours and the logo.
- No new fonts, tracking or dependencies.
