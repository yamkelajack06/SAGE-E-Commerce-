import ShoppingBagIcon from "../assets/shopping-bag.png";
import ReturnIcon from "../assets/back.png";
import { Link } from "react-router-dom";
import "../styles/cart.css";
import CartItem from "../components/cartItemCard";
import OrderSummary from "../components/payment";
import { useAppContext } from "../context/AppContext";

const Cart = () => {
  const { globalState } = useAppContext();
  const numItems = globalState.cartCount;
  const cartItems = globalState.cartItems;

  let item;
  numItems === 1 ? (item = "item") : (item = "items");

  if (numItems == 0) {
    return (
      <>
        <div className="return">
          <button className="return">
            <Link to="/">
              <img src={ReturnIcon} alt="return button arrow" />{" "}
            </Link>
          </button>
        </div>
        <div className="cart empty" aria-label="cart page">
          <img src={ShoppingBagIcon} className="cart-bag" />
          <h1>Your cart is empty</h1>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <button className="cart-return">
            <Link to="/products">Start Shopping</Link>
          </button>
        </div>
      </>
    );
  } else {
    return (
      <>
        <div className="return">
          <button className="return">
            <Link to="/">
              <img src={ReturnIcon} alt="return button arrow" />{" "}
            </Link>
          </button>
          <h1 className="num-items">
            Shopping cart {"("}
            {numItems} {item}
            {")"}
          </h1>
        </div>

        <div className="cart not-empty">
          <div className="cart-items-container">
            {cartItems.map((cartItem) => (
              <CartItem
                key={cartItem.id}
                product={cartItem}
                description={cartItem.title}
                category={cartItem.category}
                price={cartItem.price}
                img={cartItem.image}
              />
            ))}
          </div>
          <OrderSummary />
        </div>
      </>
    );
  }
};

export default Cart;
