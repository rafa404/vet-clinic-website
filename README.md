# Fern & Paw · Veterinary clinic website

[**Open the clinic demo**](https://rafa404.github.io/vet-clinic-website/) · [Mobile screenshot](docs/mobile.png)

Pick a time for Pip’s first visit, browse services, or search the shop and make a practice receipt. This fictional clinic runs entirely in the browser. The portfolio version uses sample pets and shows local previews for visit requests, messages and checkout.

![Desktop preview of Fern and Paw with a dog and kitten illustration](docs/home.png)

## Try the site

1. Choose **Try a visit**. Select a service, a date and a time. The form flags incomplete requests and past dates.
2. In **Store**, search for cat food, add an item and change the quantity in the basket. Refresh the page to check that the basket is still there.
3. Choose **Try checkout** to see the example total in Bangladeshi taka. Making the sample receipt clears the basket.
4. Use **Questions** or **Reviews** to preview a message, then edit it.

**Use made-up details only.** The forms have no delivery endpoint. Nothing is booked, charged, sent or posted. No one monitors these previews. This project provides no medical advice.

## Run locally

Use Node.js 24.15 and npm 11.12 or a compatible release. From this directory run

```sh
npm ci --ignore-scripts
npm run dev -- --host 127.0.0.1
```

Open [the local website](http://127.0.0.1:5174/). Press Ctrl+C to stop. No environment file, account, database or API key is needed.

| Command | Purpose |
| --- | --- |
| `npm test` | Run Vitest checks for data, assets and form validation |
| `npm run build` | Type-check the TypeScript project and build the static site in `dist/` |
| `npm run preview -- --host 127.0.0.1` | Serve that production build at the URL printed by Vite |

## How it works

```mermaid
flowchart TD
  Data["TypeScript catalogue and services"] --> Views["React pages"]
  Views --> Cart["Basket and totals"]
  Cart <-->|IDs and quantities| Tab["Tab session storage"]
  Cart --> Receipt["Sample receipt"]
  Views --> Forms["React Hook Form and Zod"]
  Forms --> Preview["In-memory preview"]
```

React Router uses hash routes so reloading a nested screen works under a project subdirectory. Vite emits relative asset URLs. Tailwind handles layout, React Hook Form manages form state and Zod validates the inputs. The build disallows outgoing connections and form submissions through its content security policy.

The [catalogue](src/data/products.ts) supplies product IDs, prices and availability. The [cart](src/store/cart.tsx) stores only IDs and quantities in the tab and still works in memory if storage is unavailable. On reload it drops unknown products, out-of-stock items and quantities outside 1–99. A nonempty basket adds a simulated delivery charge of 80 taka. A separate legacy transaction format validator has unit tests and no payment integration.

The [workflow](.github/workflows/portfolio.yml) checks builds and tests. Publishing is a separate manual action on the main branch of the designated public repository. Only the contents of `dist/` are eligible.

## Credits and rights

The dog and kitten illustration was generated for this fictional demo. Icons use Lucide. Nunito Sans and Plus Jakarta Sans are served locally through Fontsource. Their [Nunito Sans](public/LICENSE-nunito-sans.txt) and [Plus Jakarta Sans](public/LICENSE-plus-jakarta-sans.txt) notices are included. The build writes dependency notices to `THIRD-PARTY.txt`. Third-party works keep their own terms. No general reuse license is granted for the project code or artwork.
