import { Link } from "react-router-dom";
import faceBookIcon from "../assets/facebook-icon.png";
import instaIcon from "../assets/instagram-icon.png";
import twitterIcon from "../assets/twitter-icon.png";
import emailIcon from "../assets/email-icon.png";
import "../styles/footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer>
      <div className="summary">
        <h1 id="store-name">SAGE</h1>
        <p className="summary" aria-label="store summary">
          Discover timeless pieces that blend contemporary style with
          sustainable practices. Our curated collection celebrates quality,
          comfort. and conscious living.
        </p>
        <form role="submit-email">
          <input type="email" />
          <button type="submit" aria-label="email submit" id="email-submit">
            Submit
          </button>
        </form>
      </div>
      <div className="products">
        <h5>Shop</h5>
        <ul>
          <li>
            <Link to="/products">All products</Link>
          </li>
          <li>
            <Link>Men's products</Link>
          </li>
          <li>
            <Link>Women's products</Link>
          </li>
          <li>
            <Link>Jewelery</Link>
          </li>
          <li>
            <Link>Electronics</Link>
          </li>
        </ul>
      </div>
      <div className="support">
        <ul>
          <li>
            <Link>About us</Link>
          </li>
          <li>
            <Link>Contacts</Link>
          </li>
          <li>
            <Link>Shippings and returns</Link>
          </li>
          <li>
            <Link>Shippings and returns</Link>
          </li>
          <li>
            <Link>FAQ</Link>
          </li>
        </ul>
      </div>
      <div className="terms-of-servive">
        <p>©{currentYear} SAGE. All rights reserved</p>
        <div className="icons-container">
          <button aria-label="view instagram account">
            <img src={instaIcon} alt="instagram icon" />
          </button>
          <button aria-label="view facebook account">
            <img src={faceBookIcon} alt="facebook icon" />
          </button>
          <button aria-label="view twitter account">
            <img src={twitterIcon} alt="twitter icon" />
          </button>
          <button aria-label="contact on email">
            <img src={emailIcon} alt="email icon" />
          </button>
        </div>
      </div>
      <div className="policy-navigation">
        <p>Policy</p>
        <p>Terms of service</p>
      </div>
    </footer>
  );
};

export default Footer;
