# ARZ Movers website

## Deploy
- **GitHub Pages:** upload `index.html` to a repository, then Settings → Pages → Deploy from a branch → main / root.
- **Cloudflare Pages:** Workers & Pages → Create → Pages → Upload assets → upload a folder holding only `index.html`.

## Connect AI chat
1. Create a Cloudflare Worker and paste in `worker.js`.
2. In its Variables, add `AI_API_KEY` as a **secret**, plus `AI_URL`, `AI_MODEL` and `ALLOWED_ORIGIN` (your site, e.g. `https://name.github.io`, no path or trailing slash).
3. Set `AI_ENDPOINT` in `index.html` to the Worker URL and update the privacy text.
4. Add a Cloudflare rate-limiting rule and a spending cap at your AI provider. The origin check alone does not stop scripted abuse.

## Editable details
In `CFG` (top of the script): WhatsApp number, sizes, areas, extras, floor and lift charges, currency rates.
In the HTML/JS: phone, email, licence 941914, company name, "since 2003", 1000+ moves, hours, payment methods, insurance wording, services, FAQs, emirate text, checklist, terms, privacy. The chat price text and `worker.js` also repeat prices.

## Sample prices (AED, before VAT)
| Item | Price |
|---|---|
| Studio / 1BR / 2BR / 3BR | 600–1,200 / 900–1,800 / 1,400–2,800 / 2,000–4,000 (current site) |
| 4BR villa / Office | 3,500–9,000 / 4,000–12,000 (current site) |
| 5+BR villa / Single item | 5,000–12,000 / 250–600 (**sample**) |
| Route (**sample**) | Sharjah 250, Ajman 350, Abu Dhabi 700, RAK 800, Fujairah 900 |
| Extras (**sample**, scaled by size) | Packing 350, dismantling 150, assembly 180, storage 500, cleaning 400, heavy 300, unpacking 250 |
| Access (**sample**) | 30 per floor, 250 no-lift base |
| Size multipliers | Studio .6, 1BR .8, 2BR 1, 3BR 1.3, 4BR 1.8, 5+ 2.3, office 2, item .3 |

## Verify before launch
Licence, insurance, move count, payment providers, prices, currency rates, the cleaning service, and the sample review card. Umm Al Quwain is not in the calculator's location list; the quote form accepts it.
