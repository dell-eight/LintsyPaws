import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "../cart/CartContext";
import { products, type Product } from "../data/products";
import { SectionReveal } from "./SectionReveal";

function ProductVisual({ accent, image, imageAlt }: Pick<Product, "accent" | "image" | "imageAlt">) {
  return (
    <div className={`product-visual ${accent}`}>
      <img src={image} alt={imageAlt} loading="lazy" />
    </div>
  );
}

export function ProductBundles() {
  const { addItem, addedItemName } = useCart();

  return (
    <SectionReveal>
      <section className="products-section page-shell" id="products">
        <div className="section-heading">
          <span className="eyebrow">Shop cleanup kits</span>
          <h2>Choose the bundle that fits your home routine.</h2>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className={`product-card ${product.badge ? "featured" : ""}`} key={product.name}>
              {product.badge && <span className="badge">{product.badge}</span>}
              <ProductVisual accent={product.accent} image={product.image} imageAlt={product.imageAlt} />
              <div className="product-copy">
                <h3>{product.name}</h3>
                <p className="product-subtitle">{product.subtitle}</p>
                <p className="price">{product.price}</p>
                <p className="best-for">Best for: {product.bestFor}</p>
                <ul>
                  {product.includes.map((item) => (
                    <li key={item}>
                      <Check aria-hidden="true" size={17} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <button className="button product-button" type="button" onClick={() => addItem(product)}>
                <ShoppingCart aria-hidden="true" size={18} />
                {addedItemName === product.name ? "Added to cart" : product.cta}
              </button>
            </article>
          ))}
        </div>
      </section>
    </SectionReveal>
  );
}
