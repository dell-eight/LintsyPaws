import { CheckCircle2, Home, PackageCheck, Repeat2 } from "lucide-react";
import { SectionReveal } from "./SectionReveal";

const benefits = [
  {
    title: "Reusable, Not Disposable",
    text: "Stop buying sticky lint roller refills again and again.",
    icon: Repeat2,
  },
  {
    title: "Made for Daily Fur Mess",
    text: "Perfect for sofas, bedsheets, clothes, car seats, and pet corners.",
    icon: Home,
  },
  {
    title: "Bundle-Based Solution",
    text: "Choose a kit that fits your home instead of buying random tools one by one.",
    icon: PackageCheck,
  },
  {
    title: "Easy to Demo, Easy to Trust",
    text: "Simple before-and-after cleanup makes the result clear.",
    icon: CheckCircle2,
  },
];

export function WhyLintsyPets() {
  return (
    <SectionReveal>
      <section className="why-section page-shell" id="why-lintsypets">
        <div className="section-heading">
          <span className="eyebrow">Why choose LintsyPets?</span>
          <h2>One friendly system for the places fur actually lands.</h2>
        </div>
        <div className="benefit-grid">
          {benefits.map(({ title, text, icon: Icon }, index) => (
            <article className="benefit-card" key={title}>
              <div className={`benefit-visual visual-${index + 1}`}>
                <Icon aria-hidden="true" size={34} />
                <span className="mini-paw" />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SectionReveal>
  );
}
