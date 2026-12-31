import nodemailer from "nodemailer";
import { store } from "@/config/store";
import { db } from "@/lib/db";
import { customerEmail, storeEmail, type EmailOrder } from "@/lib/order-email";

function mailer() {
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
  return { transport, from, inbox: ORDER_INBOX };
}

async function send(order: EmailOrder) {
  const { transport, from, inbox } = mailer();

  const results = await Promise.allSettled([
    transport.sendMail({ from, to: inbox, replyTo: order.email, ...storeEmail(order) }),
    transport.sendMail({ from, to: order.email, replyTo: inbox, ...customerEmail(order) }),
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

/** Tells the store to check a payment. Never throws: the proof is already saved. */
export async function sendProofNotice(number: string, reference: string) {
  try {
    const { transport, from, inbox } = mailer();
    await transport.sendMail({
      from,
      to: inbox,
      subject: `Payment proof for order ${number}`,
      text: `The customer uploaded proof of payment for order ${number}.\nReference: ${reference}\n\nCheck it in the dashboard before accepting the order.`,
    });
  } catch (error) {
    console.error(`Proof notice failed for order ${number}`, error);
  }
}

/** Returns false if the email could not be sent. The details are already saved. */
export async function sendPaymentDetailsEmail(order: {
  number: string;
  email: string;
  paymentDetails: string | null;
  accessKey: string | null;
}) {
  try {
    const { transport, from, inbox } = mailer();
    await transport.sendMail({
      from,
      to: order.email,
      replyTo: inbox,
      subject: `${store.name}: payment details for order ${order.number}`,
      text: [
        `Payment details for your order ${order.number}:`,
        "",
        order.paymentDetails,
        "",
        "After paying, upload a screenshot here:",
        `https://${store.domain}/order/${order.number}?key=${order.accessKey}`,
      ].join("\n"),
    });
    return true;
  } catch (error) {
    console.error(`Payment details email failed for order ${order.number}`, error);
    return false;
  }
}

/** Asks a customer to review a completed order. Never throws: the order is already updated. */
export async function sendReviewInvite(order: { number: string; email: string; accessKey: string | null }) {
  try {
    const { transport, from, inbox } = mailer();
    await transport.sendMail({
      from,
      to: order.email,
      replyTo: inbox,
      subject: `${store.name}: how was order ${order.number}?`,
      text: [
        `Thank you for your order ${order.number}.`,
        "",
        "Tell other customers what you thought of what you bought:",
        `https://${store.domain}/order/${order.number}?key=${order.accessKey}`,
      ].join("\n"),
    });
  } catch (error) {
    console.error(`Review invite failed for order ${order.number}`, error);
  }
}
