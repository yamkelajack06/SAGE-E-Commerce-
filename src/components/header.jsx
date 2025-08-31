import { Link } from "react-router-dom";
import cartIcon from "../assets/cart-icon.png";
import "../styles/header.css";

const Header = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <header>
      <h1 id="store-name">SAGE</h1>
      <nav>
        <ul className="navigations">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/products">Products</Link>
          </li>
          <li>
            <Link to="/cart">Categories</Link>
          </li>
        </ul>
      </nav>
      <form role="search">
        <input id="search-input" type="text" placeholder="Search products..." />
      </form>
      <button id = "cart" aria-label="View cart" onClick={handleSubmit}>
        <Link to="/cart">
          <img src={cartIcon} alt="" className="cart-icon" />
        </Link>
      </button>
    </header>
  );
};

export default Header;
