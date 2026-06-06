# PayMongo Checkout Notes

The current React cart is ready for checkout, but real payments should be added through a backend endpoint.

Future production flow:

1. React sends cart item ids, quantities, and customer details to your server.
2. The server validates products and prices against a trusted catalog.
3. The server creates a PayMongo Checkout Session with `PAYMONGO_SECRET_KEY`.
4. React redirects the customer to PayMongo's hosted checkout URL.
5. A webhook verifies the final payment result and updates the order.

Required environment variables:

- `PAYMONGO_SECRET_KEY`
- `PAYMONGO_WEBHOOK_SECRET`
- `SITE_URL`

Do not place PayMongo secret keys in `.env` variables prefixed with `VITE_`.
