// Replace the placeholders with the client's details.
// The email is a placeholder until the domain is confirmed.
export const store = {
  name: "Leafly Dispensary",
  email: "info@sitename.com",
  phone: "",
  address: "",
  hours: "",
  currency: "USD",
  locale: "en-US",
  minimumAge: 21,
  deliveryFee: 0, // smallest currency unit
  domain: "leaflydispensary.com",
  // Only the single best discount applies to an order. Amounts are in cents.
  offers: {
    holiday: { name: "Christmas offer", percent: 30, endsAt: "2027-02-01T00:00:00-05:00", endLabel: "January 31, 2027" },
    waitlist: { code: "WELCOME10", percent: 10 },
    loyalty: { percent: 25, minSpend: 100_000 },
  },
};
