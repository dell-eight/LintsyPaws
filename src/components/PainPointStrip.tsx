import { BedDouble, Car, Shirt, WashingMachine } from "lucide-react";

const painPoints = [
  {
    title: "For Sofas & Beds",
    text: "Lift fur from fabric surfaces without disposable sheets.",
    icon: BedDouble,
  },
  {
    title: "For Clothes",
    text: "Clean up black shirts, uniforms, and everyday outfits.",
    icon: Shirt,
  },
  {
    title: "For Cars",
    text: "Remove fur from seats after pet rides.",
    icon: Car,
  },
  {
    title: "For Laundry",
    text: "Catch loose fur before it sticks again.",
    icon: WashingMachine,
  },
];

export function PainPointStrip() {
  return (
    <section className="pain-strip page-shell" aria-label="Where LintsyPets helps">
      {painPoints.map(({ title, text, icon: Icon }) => (
        <article className="pain-card" key={title}>
          <span className="icon-pill">
            <Icon aria-hidden="true" size={22} />
          </span>
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
