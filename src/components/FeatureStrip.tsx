import { Car, Shirt, Sofa } from "lucide-react";

const features = [
  {
    title: "Sofas & Beds",
    text: "Remove fur from couches, blankets, pillows, and sheets.",
    icon: Sofa,
  },
  {
    title: "Clothes & Uniforms",
    text: "Keep black shirts, office clothes, and daily outfits fur-free.",
    icon: Shirt,
  },
  {
    title: "Cars & Laundry",
    text: "Clean car seats and catch loose fur before laundry day.",
    icon: Car,
  },
];

export function FeatureStrip() {
  return (
    <section className="feature-strip page-shell" id="how-it-works" aria-label="How LintsyPets works">
      <div className="feature-grid">
        {features.map(({ title, text, icon: Icon }) => (
          <article className="feature-item" key={title}>
            <span className="feature-icon">
              <Icon aria-hidden="true" size={25} />
            </span>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
