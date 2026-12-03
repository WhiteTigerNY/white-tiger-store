# WHITE TIGER storefront

A responsive static storefront with product filters, product details, size selection, and a working shopping cart.

## Run locally
Open `index.html` in a modern browser. No build tools or server are required.

## Free hosting with GitHub Pages
1. Create a GitHub account and a new public repository (for example `white-tiger-store`).
2. Upload `index.html`, `styles.css`, and `script.js` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. GitHub will publish the site at a `github.io` address.

GitHub Pages hosting is free for public repositories. A custom domain is optional and usually costs money.

## Before taking real orders
The cart works in the browser and remembers items on that device. The checkout button currently shows a demo order summary; it does not charge customers or send orders to you. To accept real payments, connect a payment provider (such as Stripe or Shopify's checkout) and configure shipping, taxes, refunds, privacy/terms, and order fulfillment. Payment processors charge transaction fees. Do not collect or store card details yourself.

## Customize products
Edit the `products` array near the top of `script.js`. Each product has an `id`, `name`, `category`, `price`, `kind`, `tone`, and `desc`. Product artwork is currently generated with CSS placeholders; replace those with your own product photos before launch.
