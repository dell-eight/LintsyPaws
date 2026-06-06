import { CartDrawer } from "./components/CartDrawer";
import { CustomerLove } from "./components/CustomerLove";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { FeatureStrip } from "./components/FeatureStrip";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { ProductBundles } from "./components/ProductBundles";
import { SpecialOffer } from "./components/SpecialOffer";
import { WhyChoose } from "./components/WhyChoose";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeatureStrip />
        <WhyChoose />
        <CustomerLove />
        <ProductBundles />
        <SpecialOffer />
        <FAQ />
      </main>
      <CartDrawer />
      <Footer />
    </>
  );
}
