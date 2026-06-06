import { DecorativePaw } from "./DecorativePaw";
import { SectionReveal } from "./SectionReveal";
import petImageOne from "../assets/pet_images_transparent/pet_image_1_transparent.png";
import petImageTwo from "../assets/pet_images_transparent/pet_image_2_transparent.png";
import petImageThree from "../assets/pet_images_transparent/pet_image_3_transparent.png";

const blocks = [
  {
    title: "Reusable, Not Disposable",
    text: "Stop buying sticky lint roller refills again and again. LintsyPets is made for repeated everyday cleanup.",
    benefits: ["Reusable cleanup tool", "Less refill waste"],
    tone: "peach",
    image: petImageOne,
    alt: "Orange kitten sitting in a soft peach pet-themed circle",
  },
  {
    title: "Made for Daily Fur Mess",
    text: "Perfect for sofas, bedsheets, clothes, car seats, pet corners, and laundry areas.",
    benefits: ["Works across home fabrics", "Built for everyday fur"],
    tone: "purple",
    image: petImageTwo,
    alt: "Cat and golden dog in a soft lavender pet-themed oval",
  },
  {
    title: "Bundle-Based Solution",
    text: "Choose a kit that fits your home instead of buying random tools one by one.",
    benefits: ["Home cleanup kit options", "Sofas, uniforms, cars, laundry"],
    tone: "blue",
    image: petImageThree,
    alt: "Smiling pet owner holding a corgi in a soft blue pet-themed oval",
  },
];

function OrganicVisual({
  tone,
  index,
  image,
  alt,
}: {
  tone: string;
  index: number;
  image: string;
  alt: string;
}) {
  return (
    <div className={`organic-visual ${tone}`}>
      <DecorativePaw
        className="organic-paw organic-paw-main"
        variant={tone === "blue" ? "blue" : tone === "peach" ? "pink" : "lavender"}
        size={118}
        rotation={index % 2 === 0 ? -12 : 14}
        opacity={0.22}
      />
      <img className="why-pet-image" src={image} alt={alt} loading={index === 0 ? "eager" : "lazy"} />
    </div>
  );
}

export function WhyChoose() {
  return (
    <SectionReveal>
      <section className="why-choose page-shell" id="about">
        <DecorativePaw className="why-bg-paw why-bg-paw-right" variant="lavender" size={190} rotation={18} opacity={0.12} />
        <h2>
          Why <span className="circled-word">Choose</span> LintsyPets?
        </h2>
        <p className="why-kicker">Reusable cleanup tools bundled for real pet-owner problems.</p>
        <div className="why-flow">
          {blocks.map((block, index) => (
            <article className={`why-row ${index % 2 === 1 ? "reverse" : ""}`} key={block.title}>
              <OrganicVisual tone={block.tone} index={index} image={block.image} alt={block.alt} />
              <div className="why-copy">
                <h3>{block.title}</h3>
                <p>{block.text}</p>
                <ul className="why-benefits">
                  {block.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SectionReveal>
  );
}
