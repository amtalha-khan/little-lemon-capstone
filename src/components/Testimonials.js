// src/components/Testimonials.js
function Testimonials() {
  const reviews = [
    { name: "Emily", rating: "⭐⭐⭐⭐⭐", text: "Absolutely loved the food!" },
    { name: "John", rating: "⭐⭐⭐⭐", text: "Great service and cozy vibe." },
    {
      name: "Ava",
      rating: "⭐⭐⭐⭐⭐",
      text: "Best Mediterranean food in town.",
    },
    {
      name: "Ryan",
      rating: "⭐⭐⭐⭐",
      text: "Will definitely come back again.",
    },
  ];

  return (
    <section className="testimonials">
      <h2>Testimonials</h2>
      <div className="reviews">
        {reviews.map((review, i) => (
          <div key={i} className="review-card">
            <p>{review.rating}</p>
            <h4>{review.name}</h4>
            <p>{review.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
