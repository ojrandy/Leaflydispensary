// Replace the placeholders with the client's details.
export const store = {
  name: "Leafly Dispensary",
  licence: "CDL-20193-CA-408472",
  email: "info@leaflydispensary.com",
  phone: "",
  address: "",
  hours: "",
  currency: "USD",
  locale: "en-US",
  timeZone: "America/New_York",
  minimumAge: 21,
  deliveryFee: 0, // smallest currency unit
  domain: "leaflydispensary.com",
  // Smallest item total an order can have, after the discount. Delivery does not count. In cents.
  minimumOrder: 25_000,
  // Only the single best discount applies to an order. Amounts are in cents.
  offers: {
    holiday: { name: "Christmas offer", percent: 30, endsAt: "2027-02-01T00:00:00-05:00", endLabel: "January 31, 2027" },
    waitlist: { code: "WELCOME10", percent: 10 },
    loyalty: { percent: 25, minSpend: 100_000 },
  },
};
