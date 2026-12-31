// Information and legal pages. Same text format as the blog.
// Pages with `draft: true` show a notice until the client has approved them.
import { store } from "../config/store";

export type DocPage = { title: string; summary: string; updated: string; draft?: boolean; legal?: boolean; body: string };

const { name, email, minimumAge: age, offers } = store;
const updated = "31 December 2026";
const loyaltySpend = `$${(offers.loyalty.minSpend / 100).toLocaleString("en-US")}`;
const minimumOrder = `$${(store.minimumOrder / 100).toLocaleString("en-US")}`;

export const pages = {
  "how-to-order": {
    title: "How to order",
    summary: "Order online in a few minutes and pay online with the option you choose.",
    updated,
    body: `## Before you start

You must be ${age} or older. No account is needed.

## Choose your products

Browse the [shop](/shop) by category, search by name or use the filters. Open a product to see its details, then add it to your cart.

The minimum order is ${minimumOrder} in items, counted after any discount. Delivery fees do not count towards it.

## Check out

Enter your name, phone number and email, and choose delivery or pickup. Delivery needs an address. If you have a discount code, enter it here.

## Confirmation

You receive an order number and an email. We contact you to confirm the details before the order goes out.

## Payment

Choose a payment option at checkout, send the total and upload a screenshot of the payment on your order page. We accept the order once we have checked it. Have your photo ID ready.

Questions? See the [FAQ](/faq) or [contact us](/contact).`,
  },
  delivery: {
    title: "Delivery and pickup",
    summary: "How your order reaches you, and what happens at the door or counter.",
    updated,
    draft: true,
    body: `## Choosing

Select delivery or pickup at checkout. Any delivery fee is shown before you place the order.

## Delivery

- Delivery is made only to places where it is lawful
- The recipient must be ${age} or older and show valid photo ID
- We do not leave orders unattended
- If nobody suitable is available, the order is returned and we contact you

## Pickup

Wait for our confirmation before you travel. Bring your order number and photo ID.

## Delays

If something will be late or unavailable, we contact you. You can cancel an order before it has been handed over.

Delivery areas and times are still to be confirmed.`,
  },
  returns: {
    title: "Returns and refunds",
    summary: "What to do if something is wrong with your order.",
    updated,
    draft: true,
    legal: true,
    body: `## Check on arrival

Please check your items and seals when you receive them.

## When we will help

- The item is damaged or faulty
- You received the wrong item
- An item is missing
- The product is subject to a recall

Tell us within 48 hours at ${email}, with your order number and a photo. Keep the product and its packaging.

## What we offer

After checking, a replacement or a refund of what you paid for the item.

## What we cannot accept

For safety and legal reasons, opened products and change-of-mind returns cannot be accepted unless the law requires it.

Your statutory rights are not affected.`,
  },
  privacy: {
    title: "Privacy policy",
    summary: "What we collect, why, and your choices.",
    updated,
    draft: true,
    legal: true,
    body: `## Who we are

${name} runs this website under licence number ${store.licence}. Contact us about privacy at ${email}.

## What we collect

- Orders: your name, phone number, email, delivery address if you choose delivery, any note, and what you ordered
- Waiting list: your email and, if you give it, your name
- Reviews: your rating, comment and the name you choose to show, which are public once approved. Anyone can write one. We email you an invitation to review a completed order
- Technical data needed to run and protect the site, such as your IP address for limiting abuse

## Why we use it

To fulfil and confirm your orders, to meet legal and record keeping duties, to work out the returning customer discount, to prevent fraud and, only if you asked, to send news and offers.

## Payments

No payment card details are collected on this website. When you pay online, we store the screenshot and reference you upload so we can confirm your payment.

## Sharing

We do not sell your data. We share it only with providers who help us run the service, such as hosting, email and live chat, or where the law requires. Live chat is provided by Smartsupp, which receives what you type in the chat and technical data about your visit.

## How long we keep it

As long as needed for the purpose above and any legal retention period.

## Your rights

You may ask to see, correct or delete your data, or to leave the waiting list. Email ${email}. You may also complain to your data protection or consumer authority.

See our [cookie policy](/cookies).`,
  },
  terms: {
    title: "Terms of sale",
    summary: "The rules that apply when you use this site and place an order.",
    updated,
    draft: true,
    legal: true,
    body: `## Who you are buying from

${name}, licence number ${store.licence}. Contact us at ${email}.

## Eligibility

You must be ${age} or older and legally able to buy cannabis where you are. We may ask for photo ID and refuse any order.

## Orders

An order is a request. It is accepted when we confirm it. Stock and prices are checked when you order. Product images are illustrative and the label on the item you receive applies.

## Prices and payment

Prices are shown in US dollars. Payment is made online with the option chosen at checkout. An order is accepted only after we have confirmed the payment.

## Discounts

One discount applies per order, the one worth most to you. Delivery fees are not discounted.

The minimum order is ${minimumOrder} in items, counted after the discount.

- ${offers.holiday.name}: ${offers.holiday.percent}% off until ${offers.holiday.endLabel}
- Waiting list code ${offers.waitlist.code}: ${offers.waitlist.percent}% off
- Returning customers: ${offers.loyalty.percent}% off once completed orders using the same email and phone total ${loyaltySpend} or more

## Cancellations and returns

See [returns and refunds](/returns).

## Acceptable use

Do not misuse the site, attempt to access other people's data, or buy for anyone underage or for resale.

## Liability

Nothing here limits any right or liability that cannot be limited by law.

## Law

The governing law is that of the place where the business is licensed. This is to be confirmed.

## Photo credits

- [Pre-rolls](https://commons.wikimedia.org/wiki/File:CBD_Pre-Rolled_Joints.jpg) by elsaolofsson, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped
- [Vape pen](https://commons.wikimedia.org/wiki/File:Vaporizer_Pen_%2825561900476%29.jpg) by Lindsay Fox, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped
- [Buds](https://commons.wikimedia.org/wiki/File:White_Tahoe_Cookie.jpg) by Beeblebrox, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), cropped
- [Jars](https://commons.wikimedia.org/wiki/File:Cannabis_Dispensary_flower.jpg) by Cannabis Tours, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), cropped
- [Flower](https://commons.wikimedia.org/wiki/File:Cannabis_Nug.jpg) by PhillipGallantMedia, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), cropped`,
  },
  cookies: {
    title: "Cookie policy",
    summary: "The small amount of information this site stores in your browser.",
    updated,
    draft: true,
    legal: true,
    body: `## What we store

- age_ok: remembers that you confirmed your age, for 30 days
- last_order: lets only your browser open your order confirmation, for 24 hours
- cart: your cart, kept in your browser until you empty or clear it
- holiday-offer-seen: stops the offer window repeating during a visit
- Sign-in cookies: used only by staff in the dashboard
- Live chat: our chat provider, Smartsupp, stores cookies and similar data so a conversation carries over between pages and visits

## No advertising trackers

This site does not currently use advertising or analytics cookies. If that changes, this page will be updated and consent asked where required.

## Your control

You can clear or block these in your browser. The cart and order confirmation will not work without them.

See the [privacy policy](/privacy).`,
  },
  "age-policy": {
    title: "Age policy",
    summary: `Only adults aged ${age} or over may use this shop.`,
    updated,
    legal: true,
    body: `## The rule

You must be ${age} or older to enter the site and to order.

## How we check

You confirm your age when you arrive. We check valid government photo ID at delivery or pickup. No ID means no handover.

## Buying for others

It is unlawful to pass cannabis to a minor. We refuse orders we believe are intended for one.

## Parents and guardians

Parental control software can block this site. Keep any cannabis products locked away.`,
  },
  "responsible-use": {
    title: "Responsible use",
    summary: "Simple habits that keep you and others safe.",
    updated,
    body: `## Start low

Choose a lower strength, take a small amount and wait. Edibles can take up to two hours.

## Never drive

Do not drive or use machinery after using cannabis.

## Who should avoid it

Anyone underage, pregnant or breastfeeding. Speak to a doctor first if you take medicine or have a heart or mental health condition.

## Store safely

Original packaging, locked away from children and pets.

## Emergencies

For severe symptoms or accidental use by a child or pet, call emergency services or poison control at once.

## Getting support

If use is affecting your life, a doctor or local support service can help.

Nothing on this site is medical advice. Read more in our [guides](/blog).`,
  },
  accessibility: {
    title: "Accessibility",
    summary: "Our aim is a shop everyone can use.",
    updated,
    body: `## Our aim

We work toward the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.

## What we do

- Keyboard access and visible focus
- Text alternatives for meaningful images
- Readable contrast
- Reduced motion when your device asks for it
- Layouts that work on small screens

## Known limits

The site has not yet had an independent accessibility audit, and some product photos show small label text.

## Tell us

If something is hard to use, email ${email} with the page address and what happened. We can also help you order another way.`,
  },
} satisfies Record<string, DocPage>;

export type PageSlug = keyof typeof pages;

export const faqs = [
  {
    group: "Ordering",
    items: [
      ["Do I need an account?", "No. Add products to your cart and check out as a guest."],
      ["Can I change or cancel an order?", "Contact us as soon as possible. You can cancel before the order has been handed over."],
      ["How do I know you received it?", "You see an order number on screen and get a confirmation email."],
      ["Are you licensed?", `Yes. Our licence number is ${store.licence}.`],
    ],
  },
  {
    group: "Payment and discounts",
    items: [
      ["How do I pay?", "Choose a payment option at checkout, send the total, then upload a screenshot of the payment on your order page."],
      ["Is there a minimum order?", `Yes. Your items must come to at least ${minimumOrder} after any discount. Delivery fees do not count.`],
      ["Can I combine discounts?", "No. You get the single best discount you qualify for."],
      ["Do you take card details online?", "No. No payment card details are collected on this website. You pay in your own payment app or bank and send us the proof."],
    ],
  },
  {
    group: "Delivery and pickup",
    items: [
      ["Can I collect my order?", "Yes. Choose pickup at checkout and wait for our confirmation."],
      ["What do I need to show?", `Valid government photo ID showing you are ${age} or older.`],
    ],
  },
  {
    group: "Products",
    items: [
      ["What is the difference between indica, sativa and hybrid?", "They are common labels for strain types. Effects vary from person to person, so check the potency and start with a small amount."],
      ["Where do I find potency?", "On the product card and product page where it is available, and always on the label."],
      ["Something is wrong with my item. What now?", "Keep the packaging and contact us with your order number. See the returns page."],
    ],
  },
];
