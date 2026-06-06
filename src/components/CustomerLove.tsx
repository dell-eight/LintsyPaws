import { CheckCircle2, Shirt, Sofa } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

const cards = [
  {
    title: "Black outfits stay cleaner",
    text: "Made for pet owners who need shirts, uniforms, and daily clothes to look presentable before leaving home.",
    icon: Shirt,
  },
  {
    title: "Sofas feel guest-ready",
    text: "Quickly collect visible fur from couches, pillows, and blankets without reaching for disposable sheets.",
    icon: Sofa,
  },
  {
    title: "Less refill stress",
    text: "Reusable cleanup helps you keep a steady home routine without buying sticky refills again and again.",
    icon: CheckCircle2,
  },
];

export function CustomerLove() {
  return (
    <SectionReveal>
      <section className="customer-love page-shell" id="reviews" aria-labelledby="customer-love-title">
        <div className="section-heading compact">
          <span className="eyebrow">What customers will love</span>
          <h2 id="customer-love-title">Loved by pet parents who are tired of fur everywhere.</h2>
          <p>Benefit cards for launch. Real customer reviews can replace these after first orders come in.</p>
        </div>
        <div className="love-grid">
          {cards.map(({ title, text, icon: Icon }) => (
            <article className="love-card" key={title}>
              <span>
                <Icon aria-hidden="true" size={24} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </SectionReveal>
  );
}
