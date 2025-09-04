import { Link } from "react-router-dom";
import "../styles/hero.css";

const HeroSection = () => {
  return (
    <section aria-label="hero section" id="hero-section">
      <h1 id="style">Timeless Style,</h1>
      <h1 id="alt-color">Modern Living</h1>
      <p>
        {" "}
        Discover timeless pieces that blend contemporary style with sustainable
        practices
      </p>
      <nav className="mobile desktop">
        <button arial-label="shop collection">
          <Link to="/products">Shop Collection</Link>
        </button>
        <button aria-label="learn more">
          <Link to = "/cart">Go to Cart</Link>
        </button>
      </nav>
    </section>
  );
};

export default HeroSection;
