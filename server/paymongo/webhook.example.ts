/**
 * Example-only PayMongo webhook handler.
 *
 * The production handler should verify the webhook signature, look up the
 * related order by metadata, and update order/payment status server-side.
 */

type PaymongoWebhookEvent = {
  data?: {
    attributes?: {
      type?: string;
      data?: unknown;
    };
  };
};

export async function handlePaymongoWebhookExample(event: PaymongoWebhookEvent) {
  if (!process.env.PAYMONGO_WEBHOOK_SECRET) {
    throw new Error("Missing PAYMONGO_WEBHOOK_SECRET");
  }

  const eventType = event.data?.attributes?.type;

  switch (eventType) {
    case "checkout_session.payment.paid":
      return { status: "paid" };
    case "checkout_session.payment.failed":
      return { status: "failed" };
    default:
      return { status: "ignored" };
  }
}
