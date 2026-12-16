# Website demos

Nine demo websites I designed and coded by hand for fictional Czech small businesses. No framework, no page builder, no build step: open `en/index.html` in a browser and it works. Most demos are a single HTML file with their own CSS and JavaScript; the café uses a small shared stylesheet, the scrapyard shop shares a data file, and the estate agency is a six-page site with shared CSS, JavaScript and listing data.

The companies, people and prices are made up. Forms do not send anything; data stays in the visitor's browser (localStorage) where a demo needs it.

| Demo | Live | What works |
|---|---|---|
| [Hotel event planner](hotel/en/index.html) | [open](https://mareksrajer.cz/ukazky/hotel/en/) | Pick a room, number of guests and extras; itemised price estimate; enquiry form |
| [Accounting office](ucetni/en/index.html) | [open](https://mareksrajer.cz/ukazky/ucetni/en/) | Monthly price calculator; the nearest tax deadline |
| [Car repair job board](zakazky/en/index.html) | [open](https://mareksrajer.cz/ukazky/zakazky/en/) | Internal tool: drag jobs between columns, money by status, overdue jobs, job detail, data kept in localStorage |
| [Furniture shop](nabytek/en/index.html) | [open](https://mareksrajer.cz/ukazky/nabytek/en/) | Product filter and sorting, basket, checkout form with validation |
| [Coffee roastery](prazirna/en/index.html) | [open](https://mareksrajer.cz/ukazky/prazirna/en/) | Basket with sizes and grind, delivery cost, next roast date, regular subscription |
| [Café on the hill](kavarna/en/index.html) | [open](https://mareksrajer.cz/ukazky/kavarna/en/) | Presentation site: the way up, opening hours, menu with prices, events |
| [Estate agency (multi-page)](reality/en/index.html) | [open](https://mareksrajer.cz/ukazky/reality/en/) | Six pages with a shared header: listings with filter and sorting kept in the URL, detail page with gallery and mortgage calculator, price estimate, viewing and contact forms |
| [Used car parts shop](vrakoviste/b/en/index.html) | [open](https://mareksrajer.cz/ukazky/vrakoviste/b/en/) | Pick a dismantled car, browse its parts, part detail, basket and enquiry |
| [Football club](klub/en/index.html) | [open](https://mareksrajer.cz/ukazky/klub/en/) | Next match with a live countdown, results, league table |

The demos are also available in Czech and German on [mareksrajer.cz](https://mareksrajer.cz/en/); the language links in each header work there, not in this repository.

Two larger demo apps have their own repositories: [quote-approvals](https://github.com/marek-srajer/quote-approvals) (React, TypeScript, PHP) and [warehouse-scanner](https://github.com/marek-srajer/warehouse-scanner) (phone barcode scanner; React, TypeScript, PHP).

Made by [Marek Šrajer](https://mareksrajer.cz/en/): custom websites and small web apps for small businesses.
