// src/components/AboutSection.js
function AboutSection() {
  return (
    <section className="about">
      <div className="about-text">
        <h1>Little Lemon</h1>
        <h2>Chicago</h2>
        <p>
          Little Lemon is a charming neighborhood bistro that serves simple food
          and classic cocktails in a lively but casual environment. The
          restaurant features a locally sourced menu with daily specials.
        </p>
      </div>
      <div className="about-images">
        <img src="/images/restaurant.jpg" alt="Restaurant interior" />
        <img src="/images/chefs.jpg" alt="Little Lemon chefs" />
      </div>
    </section>
  );
}

export default AboutSection;
