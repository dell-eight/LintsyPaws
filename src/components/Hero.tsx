import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { DecorativePaw } from "./DecorativePaw";
import heroImage from "../assets/hero_pets_and_paws_2.png";

const heroBadges = ["Reusable", "No Sticky Refills", "Fast PH Shipping"];

export function Hero() {
  return (
    <section className="hero page-shell" id="home">
      <div className="hero-copy">
        <h1>
          Keep your home <span>pet-hair free</span>, without the hassle.
        </h1>
        <p className="hero-subheadline">
          Remove fur from sofas, bedsheets, clothes, and car seats with reusable cleanup tools made for real pet homes.
        </p>
        <ul className="hero-trust-list" aria-label="LintsyPets benefits">
          {heroBadges.map((badge) => (
            <li key={badge}>
              <Check aria-hidden="true" size={15} />
              {badge}
            </li>
          ))}
        </ul>
        <div className="hero-actions">
          <a className="button button-primary" href="#products">
            Shop Pet Hair Kits <ArrowRight aria-hidden="true" size={18} />
          </a>
          <a className="button button-secondary" href="#how-it-works">
            See How It Works
          </a>
        </div>
        <p className="hero-offer">Starter kits from PHP 599.</p>
      </div>
      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        aria-label="LintsyPets pets"
      >
        <DecorativePaw className="hero-paw hero-paw-one" variant="lavender" size={220} rotation={-13} opacity={0.16} />
        <DecorativePaw className="hero-paw hero-paw-two" variant="pink" size={170} rotation={16} opacity={0.15} />
        <img
          className="hero-image"
          src={heroImage}
          alt="Dog and cat for LintsyPets pet hair cleanup kits"
        />
      </motion.div>
    </section>
  );
}
