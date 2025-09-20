import { Link } from "react-router-dom";

function Specials() {
  const specials = [
    {
      title: "Greek Salad",
      price: "$12.99",
      desc: "The famous greek salad with crispy lettuce, peppers, olives and feta cheese.",
      img: "/images/greek-salad.jpg",
    },
    {
      title: "Bruschetta",
      price: "$5.99",
      desc: "Grilled bread rubbed with garlic and seasoned with olive oil and salt.",
      img: "/images/bruschetta.svg",
    },
    {
      title: "Lemon Dessert",
      price: "$4.99",
      desc: "Fresh baked lemon bread with rich lemon flavor and moist texture.",
      img: "/images/lemon-dessert.jpg",
    },
  ];

  return (
    <section className="specials">
      <div className="specials-header">
        <h2>This week's specials!</h2>
        <Link to="/menu">
          <button>Online Menu</button>
        </Link>
      </div>
      <div className="specials-cards">
        {specials.map((item, index) => (
          <div key={index} className="special-card">
            <img src={item.img} alt={item.title} />
            <div className="card-content">
              <div className="card-header">
                <h3>{item.title}</h3>
                <span>{item.price}</span>
              </div>
              <p>{item.desc}</p>
              <button className="order-btn">Order a delivery</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Specials;
