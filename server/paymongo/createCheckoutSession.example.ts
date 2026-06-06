/**
 * Example-only PayMongo checkout endpoint.
 *
 * Keep this logic on the server. Never expose PAYMONGO_SECRET_KEY in Vite,
 * client-side React, or any public bundle.
 */

type CheckoutLineItem = {
  id: string;
  quantity: number;
};

type CheckoutCustomer = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  cityProvince: string;
  notes?: string;
};

const PRODUCT_CATALOG = {
  "furlift-glove": {
    name: "LintsyPets FurLift Glove",
    amount: 19900,
    currency: "PHP",
  },
  "furmist-brush": {
    name: "LintsyPets FurMist Brush",
    amount: 39900,
    currency: "PHP",
  },
  "mini-travel-roller": {
    name: "Mini Travel Roller Add-on",
    amount: 24900,
    currency: "PHP",
  },
} as const;

export async function createCheckoutSessionExample({
  items,
  customer,
}: {
  items: CheckoutLineItem[];
  customer: CheckoutCustomer;
}) {
  if (!process.env.PAYMONGO_SECRET_KEY) {
    throw new Error("Missing PAYMONGO_SECRET_KEY");
  }

  const lineItems = items.map((item) => {
    const product = PRODUCT_CATALOG[item.id as keyof typeof PRODUCT_CATALOG];
    if (!product || item.quantity < 1) {
      throw new Error("Invalid cart item");
    }

    return {
      name: product.name,
      amount: product.amount,
      currency: product.currency,
      quantity: item.quantity,
    };
  });

  if (lineItems.length === 0) {
    throw new Error("Cart is empty");
  }

  /**
   * Future implementation:
   * 1. Create a PayMongo Checkout Session with the validated lineItems.
   * 2. Use success_url and cancel_url pointing back to this website.
   * 3. Store your internal order id with the checkout metadata.
   * 4. Return only the hosted checkout URL to the React app.
   */
  return {
    customer,
    lineItems,
    checkoutUrl: "https://checkout.paymongo.com/example-session-url",
  };
}
