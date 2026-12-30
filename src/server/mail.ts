import nodemailer from "nodemailer";
import { db } from "@/lib/db";
import { customerEmail, storeEmail, type EmailOrder } from "@/lib/order-email";

async function send(order: EmailOrder) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ORDER_INBOX } = process.env;
  if (!SMTP_HOST || !ORDER_INBOX) throw new Error("SMTP_HOST or ORDER_INBOX is not set");

  const port = Number(SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: Boolean(SMTP_USER) && port !== 465, // never send a password unencrypted
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  const from = SMTP_USER || ORDER_INBOX;

  const results = await Promise.allSettled([
    transport.sendMail({ from, to: ORDER_INBOX, replyTo: order.email, ...storeEmail(order) }),
    transport.sendMail({ from, to: order.email, replyTo: ORDER_INBOX, ...customerEmail(order) }),
  ]);
  const failed = results.flatMap((result, i) =>
    result.status === "rejected"
      ? [`${i === 0 ? "store" : "customer"}: ${result.reason?.message ?? result.reason}`]
      : [],
  );
  if (failed.length) throw new Error(failed.join("; "));
}

/** Never throws: the order is already saved, so a mail problem is only recorded on it. */
export async function sendOrderEmails(order: EmailOrder) {
  try {
    await send(order);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Email failed for order ${order.number}: ${message}`);
    await db.order
      .update({ where: { number: order.number }, data: { emailError: message.slice(0, 500) } })
      .catch((e) => console.error("Could not record email failure", e));
  }
}
