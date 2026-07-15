# Your Clothing Store — Full E-Commerce Web App

A complete, deployable online store built with Next.js, Firebase, and Razorpay.

**What you get**
- Public storefront: browse by category, product pages, cart, checkout
- Guest checkout, or sign in with **Google**
- Cash on Delivery **and** online payments (card / UPI / netbanking via Razorpay)
- An **Owner Panel** only you can reach — add/edit/delete products, view and update orders
- Customers can view their own order history when signed in
- Product photos are added as **image URLs** (paste a link from a free host like imgbb.com) — no Firebase Storage / billing plan required

---

## 1. Create your Firebase project (free)

1. Go to [console.firebase.google.com](https://console.firebase.google.com) → **Add project**.
2. Once created, click the **Web** icon (`</>`) to register a web app. Copy the config values shown — you'll need them in step 4.
3. **Enable Authentication**: left sidebar → Build → Authentication → Get Started.
   - Sign-in method tab → enable **Google**.

Note: this project uses Google sign-in and guest checkout only. Mobile-number (OTP) sign-in was left out on purpose — Firebase requires linking a paid Blaze billing plan before it will send real SMS messages, which isn't worth it for most small stores starting out. If you want it later, it's a small addition to `AuthContext.jsx`.
4. **Enable Firestore**: Build → Firestore Database → Create database → start in production mode.

Note: this project does **not** use Firebase Storage, since Google now requires the paid Blaze plan for Storage even at low usage. Product photos are instead added as image URLs — upload your photo to a free host like [imgbb.com](https://imgbb.com), then paste the direct link into the admin panel.

5. **Get an Admin SDK key**: Project Settings (gear icon) → Service Accounts → Generate new private key. This downloads a JSON file — you'll copy three values out of it in step 4.

## 2. Deploy the security rules

The `firestore.rules` file in this project controls who can read/write what (e.g. only admins can add products). Deploy it with the Firebase CLI:

```bash
npm install -g firebase-tools
firebase login
firebase init firestore   # choose your project, keep default file names
firebase deploy --only firestore:rules
```

Or paste its contents directly into Firebase Console → Firestore → Rules and click Publish.

## 3. Create your Razorpay account

1. Sign up at [dashboard.razorpay.com](https://dashboard.razorpay.com).
2. Settings → API Keys → Generate Test Key (for trying it out) or a Live key once you're ready to accept real payments (this needs KYC/business documents — standard for any Indian payment gateway).

## 4. Set your environment variables

Copy `.env.local.example` to `.env.local` and fill it in:
- The `NEXT_PUBLIC_FIREBASE_*` values come from step 1.2.
- `FIREBASE_ADMIN_*` values come from the JSON file in step 1.6 (`project_id`, `client_email`, `private_key` — keep the `\n` characters in the private key exactly as they appear).
- The `RAZORPAY_*` values come from step 3.
- `NEXT_PUBLIC_STORE_NAME` — set this to your brand name.

## 5. Run it locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## 6. Make yourself the admin

1. On the live site, sign in once with Google, using the account you'll use to manage the store.
2. Go to Firebase Console → Firestore Database → `users` collection → find your document (matches your login).
3. Edit the `role` field from `"customer"` to `"admin"`.
4. Refresh the site — an **Admin** link now appears in the navbar, and the owner panel (Products, Orders) is unlocked for that account only. Every other visitor stays a normal customer.

## 7. Deploy it online (Vercel — recommended, free)

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → New Project → import that repo.
3. In the project's Environment Variables settings, add every value from your `.env.local`.
4. Deploy. Vercel gives you a live URL immediately; you can attach your own domain afterward under Project Settings → Domains.

## Rebranding

- Store name: set `NEXT_PUBLIC_STORE_NAME` in your environment variables.
- Colors: this project uses Tailwind's `amber`/`stone` palette throughout (search for `amber-700` to swap the accent color) — change these classes to match your brand.
- Categories/sizes: edit `src/lib/constants.js`.

## How checkout works

- **Cash on Delivery**: the order is saved straight to Firestore with `paymentStatus: "pending"`; you collect payment on delivery.
- **Online payment**: Razorpay's checkout widget opens in a popup. On success, the payment signature is verified server-side (`/api/razorpay/verify`) before the order is saved with `paymentStatus: "paid"` — this prevents a customer from faking a successful payment.

## Notes and honest limitations

- This project doesn't include email order confirmations or shipment tracking — both can be added later with Firebase Cloud Functions if you want them.
- Test thoroughly with Razorpay **test mode** keys before switching to live keys.
