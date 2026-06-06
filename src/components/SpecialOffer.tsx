import { Mail, PawPrint } from "lucide-react";
import { DecorativePaw } from "./DecorativePaw";
import { SectionReveal } from "./SectionReveal";

const offers = [
  "Launch Discount: Save on your first LintsyPets kit.",
  "Bundle Deals: Get better value with the LintsyPets Home Kit.",
  "Fur Parent Tips: Receive simple cleanup and fabric-care tips.",
];

export function SpecialOffer() {
  return (
    <SectionReveal>
      <section className="special-offer" id="contact">
        <DecorativePaw className="offer-paw offer-paw-left" variant="lavender" size={280} rotation={-22} opacity={0.24} />
        <DecorativePaw className="offer-paw offer-paw-right" variant="lavender" size={300} rotation={18} opacity={0.24} />
        <div className="offer-panel page-shell">
          <h2>Special Offers at LintsyPets</h2>
          <ul>
            {offers.map((offer) => (
              <li key={offer}>
                <PawPrint aria-hidden="true" size={19} />
                {offer}
              </li>
            ))}
          </ul>
          <form className="subscribe-form" aria-label="Subscribe for LintsyPets offers">
            <label className="sr-only" htmlFor="email">
              Email address
            </label>
            <Mail aria-hidden="true" size={20} />
            <input id="email" type="email" placeholder="your@gmail.com" />
            <button type="submit">Subscribe Now</button>
          </form>
        </div>
      </section>
    </SectionReveal>
  );
}
