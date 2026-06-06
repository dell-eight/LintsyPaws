import { ArrowRight } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

export function BeforeAfterDemo() {
  return (
    <SectionReveal>
      <section className="demo-section page-shell" id="demo">
        <div className="demo-copy">
          <span className="eyebrow">Quick cleanup demo</span>
          <h2>See the fur disappear in seconds.</h2>
          <p>
            A simple before-and-after makes the result easy to understand before
            shoppers ever reach checkout.
          </p>
          <a className="button button-primary" href="#products">
            Try the LintsyPets Home Kit <ArrowRight aria-hidden="true" size={18} />
          </a>
        </div>
        <div className="demo-cards">
          <article className="demo-card before">
            <span>Before</span>
            <div className="fabric-surface messy">
              {Array.from({ length: 34 }, (_, index) => (
                <i key={index} />
              ))}
            </div>
          </article>
          <article className="demo-card after">
            <span>After</span>
            <div className="fabric-surface clean">
              <strong>Clean surface</strong>
            </div>
          </article>
        </div>
      </section>
    </SectionReveal>
  );
}
