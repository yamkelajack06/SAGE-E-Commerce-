import { Link } from "react-router-dom";
import "../styles/hero.css";

const HeroSection = () => {
  return (
    <section aria-label="hero section" id="hero-section">
      <h1>Modern Style,</h1>
      <h1>TImeless Living</h1>
      <p>
        {" "}
        Discover timeless pieces that blend contemporary style with sustainable
        practices
      </p>
      <nav>
        <button arial-label="shop collection">
          <Link>Shop Collection</Link>
        </button>
        <button aria-label="learn more">
          <Link>Learn More</Link>
        </button>
      </nav>
    </section>
  );
};

export default HeroSection;
