import furLiftGloveImage from "../assets/products/LintsyPets FurLift Glove.png";
import furMistBrushImage from "../assets/products/LintsyPets FurMist Brush.png";
import furMiniRollerImage from "../assets/products/Mini Travel Roller Add-on.png";

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  priceAmount: number;
  bestFor: string;
  includes: string[];
  cta: string;
  badge?: string;
  accent: "peach" | "lavender" | "sage";
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  {
    id: "furlift-glove",
    name: "LintsyPets FurLift Glove",
    subtitle: "Quick pet hair remover glove for grooming and fabric cleanup",
    price: "₱199",
    priceAmount: 199,
    bestFor: "Cats, dogs, carpets, sofas, and daily fur cleanup",
    includes: [
      "Reusable fur remover glove",
      "Soft grooming surface",
      "Fabric-cleaning static side",
    ],
    cta: "Add FurLift Glove",
    accent: "lavender",
    image: furLiftGloveImage,
    imageAlt: "LintsyPets FurLift Glove removing pet hair from fabric",
  },
  {
    id: "furmist-brush",
    name: "LintsyPets FurMist Brush",
    subtitle: "Gentle steam grooming for cats & small pets",
    price: "₱399",
    priceAmount: 399,
    bestFor: "Loose fur, daily grooming, and pet massage",
    includes: [
      "Steam mist spray",
      "Soft grooming bristles",
      "Anti-splash design",
    ],
    cta: "Add FurMist Brush",
    accent: "peach",
    image: furMistBrushImage,
    imageAlt: "LintsyPets FurMist Brush with mist spray for pet grooming",
  },
  {
    id: "mini-travel-roller",
    name: "Mini Travel Roller Add-on",
    subtitle: "Compact fur remover for on-the-go cleanup",
    price: "₱249",
    priceAmount: 249,
    bestFor: "Clothes, bags, office, and car",
    includes: ["Compact fur remover", "Easy travel size"],
    cta: "Add Mini Roller",
    accent: "sage",
    image: furMiniRollerImage,
    imageAlt: "Compact reusable fur cleanup tool for clothes and travel",
  },
];
