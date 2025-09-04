import { Link } from "react-router-dom";
import formatRand from "../utils/formater";
import "../styles/orderSummary.css";

//Default Values
const DEFAULT_SUBTOTAL = formatRand(750);
const DEFAULT_TAX_RATE = formatRand(0.15);
const DEFAULT_SHIPPING = formatRand(120.5);
const OrderSummary = ({
  subTotal = DEFAULT_SUBTOTAL,
  TAXRate = DEFAULT_TAX_RATE,
  ShippingRate = DEFAULT_SHIPPING,
}) => {
  const TAX = TAXRate * subTotal;
  const TOTAL = TAX + subTotal + ShippingRate;
  return (
    <div className="cart-summary">
      <h1>Order Summary</h1>
      <div className="sub-total">
        <label>Sub total</label>
        <p>{subTotal}</p>
      </div>
      <div className="shipping">
        <label>Shipping</label>
        <p>{ShippingRate}</p>
      </div>
      <div className="tax">
        <label>Tax</label>
        <p>{TAXRate}</p>
      </div>
      <div className="total">
        <h2 aria-label="price total label">Total</h2>
        <p>{subTotal}</p>
      </div>
      <div className="shipping-message no-display">
        Add {TAXRate} to get free shipping
      </div>
      <button className="checkout-button">Proceed to checkout</button>
      <button className="return-shopping">
        <Link to="/products"> Continue shopping</Link>
      </button>
    </div>
  );
};

export default OrderSummary;
