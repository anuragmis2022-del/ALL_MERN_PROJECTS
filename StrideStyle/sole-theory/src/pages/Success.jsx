
import { Link, Navigate } from "react-router-dom";
import { CheckCircle, Package, ArrowRight } from "lucide-react";

function formatPrice(amount) {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function Success() {
  const savedOrder = sessionStorage.getItem("soleTheoryOrder");

  if (!savedOrder) {
    return <Navigate to="/" replace />;
  }

  const order = JSON.parse(savedOrder);

  return (
    <main className="success-page">
      <div className="success-card">
        <div className="success-icon">
          <CheckCircle size={48} />
        </div>

        <p className="section-label">ORDER CONFIRMED</p>
        <h1>You're all set.</h1>
        <p className="success-message">
          Thank you for shopping with SOLE THEORY. Your order has been placed.
        </p>

        <div className="order-number">
          <span>ORDER ID</span>
          <strong>{order.orderId}</strong>
        </div>

        <div className="success-order-details">
          <div>
            <Package size={20} />
            <span>{order.items.length} product variant(s)</span>
          </div>

          <div>
            <span>Payment method</span>
            <strong>{order.paymentMethod}</strong>
          </div>

          <div>
            <span>Total paid / payable</span>
            <strong>{formatPrice(order.totalAmount)}</strong>
          </div>
        </div>

        <div className="delivery-address">
          <h3>Delivery address</h3>
          <p>{order.address.name}</p>
          <p>{order.address.fullAddress}</p>
          <p>{order.address.city} - {order.address.pincode}</p>
          <p>{order.address.phone}</p>
        </div>

        <Link to="/" className="continue-shopping">
          CONTINUE SHOPPING <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  );
}

export default Success;
