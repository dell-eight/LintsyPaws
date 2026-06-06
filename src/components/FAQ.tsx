import { faqs } from "../data/faqs";
import { SectionReveal } from "./SectionReveal";

export function FAQ() {
  return (
    <SectionReveal>
      <section className="faq-section page-shell" id="faq">
        <div className="section-heading">
          <span className="eyebrow">FAQ</span>
          <h2>Helpful answers before you add a kit.</h2>
        </div>
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </SectionReveal>
  );
}
