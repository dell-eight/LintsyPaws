import { Gift, Mail } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

const bullets = [
  "Free simple fur-care guide with every kit",
  "Bundle savings on the LintsyPets Home Kit",
  "Perfect starter kit for condo and apartment pet owners",
];

export function LaunchOffer() {
  return (
    <SectionReveal>
      <section className="launch-offer" id="launch-offer">
        <div className="offer-inner page-shell">
          <div>
            <span className="eyebrow light">Launch Offer for Fur Parents</span>
            <h2>Start with a cleaner sofa, outfit, and car seat.</h2>
          </div>
          <div className="offer-content">
            <ul>
              {bullets.map((bullet) => (
                <li key={bullet}>
                  <Gift aria-hidden="true" size={19} />
                  {bullet}
                </li>
              ))}
            </ul>
            <form className="email-form" aria-label="Launch updates signup">
              <label className="sr-only" htmlFor="launch-email">
                Email address
              </label>
              <Mail aria-hidden="true" size={20} />
              <input id="launch-email" type="email" placeholder="LintsyPets@gmail.com" />
              <button type="submit">Get Launch Updates</button>
            </form>
          </div>
        </div>
      </section>
    </SectionReveal>
  );
}
