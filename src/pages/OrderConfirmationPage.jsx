import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import formatRand from "../utils/formater";
import "../styles/orderConfirmation.css";

const OrderConfirmationPage = () => {
  const [orderData, setOrderData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const lastOrder = localStorage.getItem("lastOrder");
    if (lastOrder) {
      setOrderData(JSON.parse(lastOrder));
    } else {
      navigate("/");
    }
  }, [navigate]);

  if (!orderData) return null;

  const orderDate = new Date(orderData.date).toLocaleDateString("en-ZA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="order-confirmation">
      <div className="confirmation-container">
        <div className="success-icon">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <circle cx="40" cy="40" r="40" fill="#346b3b"/>
            <path d="M25 40 L35 50 L55 30" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <h1>Order Confirmed!</h1>
        <p className="confirmation-message">
          Thank you for your purchase. Your order has been successfully placed.
        </p>

        <div className="order-details">
          <div className="detail-row">
            <span className="label">Order Number:</span>
            <span className="value">{orderData.orderId}</span>
          </div>
          <div className="detail-row">
            <span className="label">Date:</span>
            <span className="value">{orderDate}</span>
          </div>
          <div className="detail-row">
            <span className="label">Email:</span>
            <span className="value">{orderData.customer.email}</span>
          </div>
        </div>

        <div className="order-items">
          <h2>Order Items</h2>
          {orderData.items.map(item => (
            <div key={item.id} className="confirmation-item">
              <img src={item.image} alt={item.title} />
              <div className="item-details">
                <p className="item-title">{item.title}</p>
                <p className="item-meta">Quantity: {item.quantity} × {formatRand(item.price)}</p>
              </div>
              <p className="item-total">{formatRand(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>

        <div className="order-summary">
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatRand(orderData.payment.subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{orderData.payment.shipping === 0 ? "FREE" : formatRand(orderData.payment.shipping)}</span>
          </div>
          <div className="summary-row">
            <span>Tax</span>
            <span>{formatRand(orderData.payment.tax)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatRand(orderData.payment.total)}</span>
          </div>
        </div>

        <div className="shipping-info">
          <h3>Shipping Address</h3>
          <p>{orderData.customer.firstName} {orderData.customer.lastName}</p>
          <p>{orderData.shipping.address}</p>
          <p>{orderData.shipping.city}, {orderData.shipping.postalCode}</p>
          <p>{orderData.customer.phone}</p>
        </div>

        <div className="action-buttons">
          <Link to="/products" className="continue-shopping">Continue Shopping</Link>
          <Link to="/" className="go-home">Go to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;