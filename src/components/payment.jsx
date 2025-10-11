import { Link } from "react-router-dom";
import formatRand from "../utils/formater";
import "../styles/orderSummary.css";
import { useAppContext } from "../context/AppContext.jsx";

const OrderSummary = () => {
  const { globalState } = useAppContext();
  
  const subTotal = globalState.cartItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
  
  const TAX_RATE = 0.15;
  const FREE_SHIPPING_THRESHOLD = 500;
  const SHIPPING_COST = 120.5;
  
  const shippingRate = subTotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = subTotal * TAX_RATE;
  const total = subTotal + tax + shippingRate;
  
  const amountNeededForFreeShipping = FREE_SHIPPING_THRESHOLD - subTotal;
  const showShippingMessage = amountNeededForFreeShipping > 0;

  return (
    <div className="cart-summary">
      <h1>Order Summary</h1>
      <div className="sub-total">
        <label>Sub total</label>
        <p>{formatRand(subTotal)}</p>
      </div>
      <div className="shipping">
        <label>Shipping</label>
        <p>{shippingRate === 0 ? "FREE" : formatRand(shippingRate)}</p>
      </div>
      <div className="tax">
        <label>Tax (15%)</label>
        <p>{formatRand(tax)}</p>
      </div>
      <div className="total">
        <h2 aria-label="price total label">Total</h2>
        <p>{formatRand(total)}</p>
      </div>
      <div className={`shipping-message ${showShippingMessage ? "" : "no-display"}`}>
        Add {formatRand(amountNeededForFreeShipping)} to get free shipping
      </div>
      <button className="checkout-button">
        <Link to="/checkout">Proceed to checkout</Link>
      </button>
      <button className="return-shopping">
        <Link to="/products"> Continue shopping</Link>
      </button>
    </div>
  );
};

export default OrderSummary;