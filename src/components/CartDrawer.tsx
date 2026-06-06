import { FormEvent, useMemo, useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatPeso, useCart } from "../cart/CartContext";

type CheckoutForm = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  cityProvince: string;
  notes: string;
};

const initialCheckoutForm: CheckoutForm = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  cityProvince: "",
  notes: "",
};

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    cartCount,
    subtotal,
    shippingFee,
    total,
    increaseItem,
    decreaseItem,
    removeItem,
    clearCart,
    closeCart,
  } = useCart();
  const [checkoutForm, setCheckoutForm] = useState(initialCheckoutForm);
  const [showCheckout, setShowCheckout] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const isCheckoutReady = useMemo(
    () =>
      Boolean(
        checkoutForm.fullName.trim() &&
          checkoutForm.email.includes("@") &&
          checkoutForm.phone.trim() &&
          checkoutForm.address.trim() &&
          checkoutForm.cityProvince.trim(),
      ),
    [checkoutForm],
  );

  function updateField(field: keyof CheckoutForm, value: string) {
    setCheckoutForm((current) => ({ ...current, [field]: value }));
    setFormMessage("");
  }

  function handleCheckoutSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isCheckoutReady) {
      setFormMessage("Please complete the required checkout details first.");
      return;
    }
    setFormMessage("Checkout details are ready. PayMongo checkout will be connected when the backend is available.");
  }

  return (
    <>
      {isCartOpen && <button className="cart-backdrop" type="button" aria-label="Close cart" onClick={closeCart} />}
      <aside className={`cart-drawer ${isCartOpen ? "open" : ""}`} aria-hidden={!isCartOpen}>
        <div className="cart-drawer-header">
          <div>
            <span className="eyebrow">Your cart</span>
            <h2>{cartCount > 0 ? `${cartCount} item${cartCount === 1 ? "" : "s"}` : "Your cart is empty"}</h2>
          </div>
          <button className="icon-button" type="button" onClick={closeCart} aria-label="Close cart">
            <X aria-hidden="true" size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <span>
              <ShoppingBag aria-hidden="true" size={32} />
            </span>
            <h3>No fur-fighting tools yet.</h3>
            <p>Add a LintsyPets product and it will stay here even after refresh.</p>
            <a className="button button-primary" href="#products" onClick={closeCart}>
              Continue shopping
            </a>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.imageAlt} />
                  <div className="cart-item-copy">
                    <h3>{item.name}</h3>
                    <p>{item.price}</p>
                    <strong>{formatPeso(item.priceAmount * item.quantity)}</strong>
                    <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                      <button type="button" onClick={() => decreaseItem(item.id)} aria-label={`Decrease ${item.name}`}>
                        <Minus aria-hidden="true" size={15} />
                      </button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => increaseItem(item.id)} aria-label={`Increase ${item.name}`}>
                        <Plus aria-hidden="true" size={15} />
                      </button>
                    </div>
                  </div>
                  <button className="remove-item" type="button" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`}>
                    <Trash2 aria-hidden="true" size={17} />
                  </button>
                </article>
              ))}
            </div>

            <div className="cart-summary">
              <div>
                <span>Subtotal</span>
                <strong>{formatPeso(subtotal)}</strong>
              </div>
              <div>
                <span>Shipping placeholder</span>
                <strong>{shippingFee === 0 ? "Calculated later" : formatPeso(shippingFee)}</strong>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <strong>{formatPeso(total)}</strong>
              </div>
              <div className="cart-actions">
                <button className="button button-secondary" type="button" onClick={() => setShowCheckout((value) => !value)}>
                  Checkout
                </button>
                <button className="clear-cart-button" type="button" onClick={clearCart}>
                  Clear cart
                </button>
              </div>
            </div>

            {showCheckout && (
              <form className="checkout-panel" onSubmit={handleCheckoutSubmit} noValidate>
                <div className="section-heading compact">
                  <span className="eyebrow">Checkout prep</span>
                  <h2>PayMongo checkout coming soon.</h2>
                  <p>Customer details are collected here for the future hosted checkout flow.</p>
                </div>
                <label>
                  Full name *
                  <input value={checkoutForm.fullName} onChange={(event) => updateField("fullName", event.target.value)} autoComplete="name" />
                </label>
                <label>
                  Email *
                  <input type="email" value={checkoutForm.email} onChange={(event) => updateField("email", event.target.value)} autoComplete="email" />
                </label>
                <label>
                  Phone number *
                  <input value={checkoutForm.phone} onChange={(event) => updateField("phone", event.target.value)} autoComplete="tel" />
                </label>
                <label>
                  Shipping address *
                  <textarea value={checkoutForm.address} onChange={(event) => updateField("address", event.target.value)} rows={3} />
                </label>
                <label>
                  City / Province *
                  <input value={checkoutForm.cityProvince} onChange={(event) => updateField("cityProvince", event.target.value)} />
                </label>
                <label>
                  Notes
                  <textarea value={checkoutForm.notes} onChange={(event) => updateField("notes", event.target.value)} rows={2} />
                </label>
                {formMessage && <p className="checkout-message">{formMessage}</p>}
                <button className="button product-button" type="submit">
                  Prepare PayMongo checkout
                </button>
                <p className="payment-note">Real payments are disabled until a server-side PayMongo Checkout Session endpoint is connected.</p>
              </form>
            )}
          </>
        )}
      </aside>
    </>
  );
}
