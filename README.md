# FIXEDVERSE website

Plain HTML site for fixedverse.in. No build step: upload these files to GitHub and connect the repository to Cloudflare Pages, Netlify or Vercel.

## Files

| File | Page |
|---|---|
| index.html | Home |
| about.html | About, founder, team, company details |
| fixed.html | FixEd |
| bized.html | BizEd |
| edfix-academy.html | EdFix Academy |
| learn.html | Free YouTube lessons |
| contact.html | Enquiry form, contact details, map |
| privacy.html, terms.html, refund.html | Policy pages (drafts to complete) |
| 404.html | "Page not found" page |
| assets/site.js | **Settings** (phone, WhatsApp, email, address, links), menu, header and footer |
| assets/styles.css | Colours, fonts and layout for every page |
| assets/favicon.svg | Browser tab icon |
| assets/images/ | Put your logos and photos here |

## Common edits

- **Phone, WhatsApp, email, address, hours, social links:** open `assets/site.js` and edit the `SITE` block at the top. Every page updates.
- **Menu items:** edit the `MENU` list in `assets/site.js`.
- **Text on a page:** open that page's `.html` file and edit the words between the tags.
- **Placeholders:** anything highlighted yellow on the site is a placeholder. In the files, search for `class="ph"` or `[`.
- **YouTube videos:** instructions are in a comment above the video sections in `learn.html` and `index.html`.

## How the enquiry form works

The Contact page form opens WhatsApp with the visitor's details already typed in, sent to the number in `SITE.whatsapp`. No server or paid tool is needed. If you would rather collect enquiries in Google Sheets, create a Google Form and paste its link into `SITE.enquiryForm`; the "Enquire now" buttons will then open it.
