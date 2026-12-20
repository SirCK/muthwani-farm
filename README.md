# Muthwani Farm

A single-page website for Muthwani Farm in Muthwani, Kenya. It presents the farm's organic produce (eggs, chicken meat, maize, beans, onions and fruits), shows egg prices, and sends orders to the farm through WhatsApp.

**Live site:** https://muthwani-farm.vercel.app

## About

The site is plain HTML, CSS and JavaScript. It has no framework, no build step and no database. Every order button opens WhatsApp with a ready-made message addressed to the farm, and the customer taps Send.

Current commercial rules shown on the page:

- A single egg costs KES 16.
- A tray of 30 eggs costs KES 450.
- Delivery is free within 5 km of the farm for orders of one tray or more. Terms apply.
- Other products are quoted on request.

## Features

- Responsive layout with a mobile menu
- Animated hero: eggs drop into a tray when the page loads
- Produce list with a WhatsApp enquiry link for each product
- Egg order builder: choose the number of trays, see the total, send the order on WhatsApp
- Delivery area graphic (5 km radius) and collapsible delivery terms
- Delivery days and order hours, plus a Google Maps link
- Name and delivery location fields included in the WhatsApp order
- Link preview image and favicon for shared links
- Respects the device's reduced-motion setting

## Tech stack

- HTML5, CSS3, vanilla JavaScript (ES6)
- Google Fonts: Fraunces and Figtree
- Git and GitHub for version control
- Vercel for hosting
- WhatsApp click-to-chat links (wa.me)

## Project structure

```
muthwani-farm/
  index.html     page structure and content
  styles.css     styling and animations
  script.js      WhatsApp links, order builder, scroll and menu behaviour
  favicon.svg    browser tab icon
  og-image.png   preview image shown when the link is shared
  vercel.json    security headers (on the payments-test branch)
  api/           simulated M-Pesa payment functions (on the payments-test branch)
    pay.js
    status.js
    callback.js
```

## Branches

- `main` is the live site. Every push to `main` is published at https://muthwani-farm.vercel.app.
- `payments-test` adds a simulated M-Pesa payment, the mobile menu and security headers. Vercel builds it as a **Preview** address, not on the live site.

Update this section when `payments-test` is merged into `main`.

## Run locally

1. Install [VS Code](https://code.visualstudio.com/), its **Live Server** extension, and [Git](https://git-scm.com/).
2. Clone the repository:

   ```
   git clone https://github.com/SirCK/muthwani-farm.git
   ```

3. Open the folder in VS Code, right-click `index.html` and choose **Open with Live Server**.

Live Server cannot run the `api` folder, so the payment button works only on a Vercel deployment.

## Configuration

- **WhatsApp number:** edit `WHATSAPP` on line 2 of `script.js`. Use international format with no plus sign, spaces or leading zero (for example `254712345678`).
- **Tray price:** edit `PRICE_PER_TRAY` in `script.js`, then update the KES text in `index.html`.
- **Colours:** edit the variables at the top of `styles.css`.
- **Test payment visibility:** `SHOW_PAYMENT` at the bottom of `script.js` hides the test payment box on the live address and shows it on previews and local testing. Set it to `true` only when real M-Pesa payments are ready.
- **Delivery days, hours and the map link:** these are plain text and links in `index.html` (delivery section and footer).

## Simulated M-Pesa payment (payments-test branch)

The `api` folder holds a test version of an M-Pesa STK Push payment. **It never contacts Safaricom and never takes real money.** The payment box is hidden on the live site (`muthwani-farm.vercel.app`) and shown only on previews and local testing.

- `pay.js` checks the tray count and phone number, calculates the price on the server and starts the (simulated) payment.
- `status.js` reports the result. The page asks it every two seconds.
- `callback.js` is where Safaricom will send results once live mode exists.

Test numbers:

- Any normal Safaricom number, for example `0712345678`: payment succeeds after about six seconds.
- A number ending in `0000`: the customer cancels.
- A number ending in `1111`: insufficient M-Pesa balance.

Environment variables (set in Vercel under Project Settings, Environment Variables, never in the code):

- `MPESA_MODE`: leave unset for test mode. `live` turns test mode off, and live mode is not implemented yet.
- `CALLBACK_TOKEN`: a secret that live-mode callbacks must carry.

Going live will need a Safaricom Daraja account and app (consumer key and secret), a paybill or till number with its passkey, a public callback address, somewhere to store payment results, and Safaricom approval.

## Deployment

The repository is connected to a Vercel project named `muthwani-farm`. Pushing to `main` publishes to production. Pushing any other branch creates a Preview deployment. No build command or output directory is needed.

## Updating the site

```
git add .
git commit -m "Describe the change"
git push
```

Wait for a **Ready** deployment in the Vercel Deployments tab, then refresh the site with Ctrl+F5. On a second computer, run `git pull` before you start working.

## Limitations

- No real shopping cart or online payment yet. An order exists only when the customer sends the WhatsApp message.
- Prices live in the code, so changing one means editing files and pushing.
- Only eggs have prices. Other products are quoted on request.
- The delivery terms are a draft and should be confirmed before relying on them.

## Roadmap

- Real photos of the farm, hens and produce
- Live M-Pesa payment through Daraja, with an on/off switch
- Wholesale section for retailers and suppliers
- Custom domain

## License

No license has been chosen yet. Until one is added, all rights are reserved by the author.

## Author

Maintained by Caleb Mounde ([@SirCK](https://github.com/SirCK)).
