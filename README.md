# Tushan Ekanayaka — Education

A responsive, single-page education website for `edu.sandaluu.com`. Plain HTML, CSS, and JavaScript; no build step. Includes sample notes, topic filters, search, and a 25-minute focus timer.

The layout is inspired by the academic homepage at https://vindulamj.github.io/. The code, text, and graphics here are original; no biography, research claims, or personal photographs were copied.

## Develop

Install Node.js, then run `npm install` and `npm run dev`.

## Deploy to Cloudflare

Run `npx wrangler login`, then `npm run deploy`. The configuration uses Workers Static Assets and binds `edu.sandaluu.com` as a custom domain. The signed-in Cloudflare account must control the domain's active DNS zone. Existing DNS records for that hostname must be reviewed before replacing them.

For automatic deployments, connect this repository through Cloudflare Workers & Pages Git integration, select `main`, leave the build command empty, and use `npx wrangler deploy` as the deploy command.

## Edit content

Edit `public/index.html` for biography, links, notes, and resources; `public/style.css` for appearance; and `public/script.js` for filtering and the timer. The profile photo and social links belong to Tushan Ekanayaka. All example material is marked as sample content.

Social icons are from Bootstrap Icons (MIT license); see `public/icons/LICENSE.txt`.

The Chess.com brand icon is from Simple Icons (CC0). Profile links open in a new tab.

Profile content follows the supplied CV. The IEEE image is workshop-series coverage, displayed alongside the supplied certification details.
