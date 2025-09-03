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
      <div className="footer-top">
        <div className="footer-summary">
          <h1 id="store-name">SAGE</h1>
          <p>
            Discover timeless pieces that blend contemporary style with sustainable
            practices. Our curated collection celebrates quality, comfort, and conscious living.
          </p>
          <form>
            <input type="email" placeholder="Your email" id = "email" />
            <button type="submit" id="email-submit">Subscribe</button>
          </form>
        </div>

        <div className="footer-shop">
          <h5>Shop</h5>
          <ul>
            <li><Link to="/products">All products</Link></li>
            <li><Link>Men's products</Link></li>
            <li><Link>Women's products</Link></li>
            <li><Link>Jewelry</Link></li>
            <li><Link>Electronics</Link></li>
          </ul>
        </div>

        <div className="footer-support">
          <h5>Support</h5>
          <ul>
            <li><Link>About us</Link></li>
            <li><Link>Contacts</Link></li>
            <li><Link>Shipping & Returns</Link></li>
            <li><Link>FAQ</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>©{currentYear} SAGE. All rights reserved</p>
        <div className="policy-navigation">
          <Link>Privacy Policy</Link>
          <Link>Terms of Service</Link>
        </div>
        <div className="social-icons">
          <button><img src={instaIcon} alt="Instagram" /></button>
          <button><img src={faceBookIcon} alt="Facebook" /></button>
          <button><img src={twitterIcon} alt="Twitter" /></button>
          <button><img src={emailIcon} alt="Email" /></button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
