import { ChevronLeft, ChevronRight } from "lucide-react";
import { DecorativePaw } from "./DecorativePaw";
import { SectionReveal } from "./SectionReveal";

const kits = [
  {
    name: "LintsyPets Basic Kit",
    price: "₱599",
    tone: "kit-peach",
  },
  {
    name: "LintsyPets Home Kit",
    price: "₱999",
    tone: "kit-blue",
  },
  {
    name: "Mini Travel Roller",
    price: "₱249",
    tone: "kit-purple",
  },
];

export function Products() {
  return (
    <SectionReveal>
      <section className="products page-shell" id="products">
        <DecorativePaw className="products-paw products-paw-left" variant="pink" size={130} rotation={-18} opacity={0.16} />
        <DecorativePaw className="products-paw products-paw-right" variant="lavender" size={150} rotation={16} opacity={0.14} />
        <h2>
          Our LintsyPets <span className="circled-word">Kits</span>
        </h2>
        <div className="product-carousel">
          <button className="carousel-arrow left" type="button" aria-label="Previous product">
            <ChevronLeft aria-hidden="true" size={26} />
          </button>
          <div className="kit-grid">
            {kits.map((kit, index) => (
              <article className={`kit-card ${kit.tone}`} key={kit.name}>
                <div className="kit-art" aria-hidden="true">
                  <span className="kit-roller" />
                  <span className="kit-handle" />
                  <span className="kit-mini" />
                  <span className="kit-catcher" />
                  {index === 1 && <span className="kit-pouch" />}
                </div>
                <div className="kit-label">
                  <strong>{kit.name}</strong>
                  <span>{kit.price}</span>
                </div>
              </article>
            ))}
          </div>
          <button className="carousel-arrow right" type="button" aria-label="Next product">
            <ChevronRight aria-hidden="true" size={26} />
          </button>
        </div>
        <div className="carousel-dots" aria-label="Product carousel position">
          <span className="active" />
          <span />
          <span />
        </div>
      </section>
    </SectionReveal>
  );
}
