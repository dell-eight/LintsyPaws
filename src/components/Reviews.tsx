import { Star } from "lucide-react";
import { reviews } from "../data/reviews";
import { SectionReveal } from "./SectionReveal";

export function Reviews() {
  return (
    <SectionReveal>
      <section className="reviews-section page-shell" id="reviews">
        <div className="section-heading">
          <span className="eyebrow">Loved by everyday fur parents</span>
          <h2>Made for real home fur problems.</h2>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="stars" aria-label="5 star review">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} aria-hidden="true" size={17} fill="currentColor" />
                ))}
              </div>
              <p>“{review.quote}”</p>
              <strong>{review.name}</strong>
            </article>
          ))}
        </div>
      </section>
    </SectionReveal>
  );
}
