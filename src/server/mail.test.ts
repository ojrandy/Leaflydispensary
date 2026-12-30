import { beforeEach, describe, expect, it, vi } from "vitest";
import type { EmailOrder } from "../lib/order-email";
import { sendOrderEmails } from "./mail";

const { sendMail, update } = vi.hoisted(() => ({ sendMail: vi.fn(), update: vi.fn() }));
vi.mock("nodemailer", () => ({ default: { createTransport: () => ({ sendMail }) } }));
vi.mock("@/lib/db", () => ({ db: { order: { update } } }));

const order: EmailOrder = {
  number: "ABC123",
  fulfilment: "DELIVERY",
  customerName: "Test Person",
  phone: "0000000000",
  email: "buyer@example.com",
  address: "1 Test Street",
  note: "private note",
  deliveryFee: 0,
  total: 2000,
  items: [{ name: "Item", quantity: 2, unitPrice: 1000 }],
};

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubEnv("SMTP_HOST", "localhost");
  vi.stubEnv("ORDER_INBOX", "shop@example.com");
  update.mockResolvedValue({});
});

describe("sendOrderEmails", () => {
  it("emails the store and the customer", async () => {
    sendMail.mockResolvedValue({});
    await sendOrderEmails(order);

    const [toStore, toCustomer] = sendMail.mock.calls.map(([message]) => message);
    expect(toStore.to).toBe("shop@example.com");
    expect(toStore.text).toContain("private note");
    expect(toCustomer.to).toBe("buyer@example.com");
    expect(toCustomer.text).not.toMatch(/private note|Test Person|Test Street/);
    expect(update).not.toHaveBeenCalled();
  });

  it("records a failure on the order without throwing", async () => {
    sendMail.mockRejectedValue(new Error("refused"));
    await expect(sendOrderEmails(order)).resolves.toBeUndefined();
    expect(update).toHaveBeenCalledWith({
      where: { number: "ABC123" },
      data: { emailError: "store: refused; customer: refused" },
    });
  });

  it("records missing settings", async () => {
    vi.stubEnv("SMTP_HOST", "");
    await sendOrderEmails(order);
    expect(sendMail).not.toHaveBeenCalled();
    expect(update).toHaveBeenCalled();
  });
});
