import { Link, Outlet } from "react-router-dom";
import cartIcon from "../assets/cart-icon.png";
import "../styles/header.css";
import Footer from "./footer";
import { useState } from "react";
import { useAppContext } from "../context/AppContext.jsx";

const Header = () => {
  const { globalState } = useAppContext();

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <header>
        <div className="space mobile-only"></div>
        <h1 id="store-name" className="desktop-only">
          SAGE
        </h1>
        <nav>
          <ul className="navigations desktop-only">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/categories">Categories</Link>
            </li>
          </ul>
        </nav>
        <form role="search">
          <input
            id="search-input"
            type="text"
            placeholder="Search products..."
          />
        </form>
        <button
          id="cart"
          aria-label="View cart"
          onClick={handleSubmit}
          className="desktop-only"
        >
          <Link to="/cart">
            <img src={cartIcon} alt="" className="cart-icon" />
            <div className="num-items"><p>{globalState.cartCount}</p></div>
          </Link>
        </button>
      </header>
      <Outlet />
      <Footer />
    </>
  );
};

export default Header;
