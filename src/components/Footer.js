import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">Little Lemon</div>

      <div className="footer-links">
        <h4>Doormat Navigation</h4>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/menu">Menu</Link>
          </li>
          <li>
            <Link to="/reservations">Reservations</Link>
          </li>
          <li>
            <Link to="/order-online">Order Online</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
        </ul>
      </div>

      <div className="footer-contact">
        <h4>Contact</h4>
        <p>
          123 Citrus Lane
          <br />
          Springfield, IL
        </p>
        <p>(917) 555-2529</p>
        <p>contact@littlelemon.com</p>
      </div>

      <div className="footer-social">
        <h4>Social Media Links</h4>
        <p>@littlelemon_dish</p>
      </div>
    </footer>
  );
}

export default Footer;
