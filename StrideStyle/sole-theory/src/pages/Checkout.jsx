
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, CreditCard, Smartphone, Wallet } from "lucide-react";
import { useCart } from "../context/CartContext";

function formatPrice(amount) {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    subtotal,
    couponDiscount,
    deliveryFee,
    totalAmount,
    clearCart,
  } = useCart();

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    pincode: "",
    city: "",
    fullAddress: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddressChange = (event) => {
    const { name, value } = event.target;

    setAddress((previousAddress) => ({
      ...previousAddress,
      [name]: value,
    }));
  };

  const handlePlaceOrder = (event) => {
    event.preventDefault();

    if (cart.length === 0) {
      setError("Your bag is empty.");
      return;
    }

    if (
      !address.name.trim() ||
      !address.phone.trim() ||
      !address.pincode.trim() ||
      !address.city.trim() ||
      !address.fullAddress.trim()
    ) {
      setError("Please fill in all delivery details.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(address.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(address.pincode)) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }

    setError("");
    setLoading(true);

    const order = {
      orderId: `ST${Date.now()}`,
      items: cart,
      address,
      paymentMethod,
      subtotal,
      couponDiscount,
      deliveryFee,
      totalAmount,
      orderDate: new Date().toISOString(),
    };

    // Mock payment: no real payment is processed.
    setTimeout(() => {
      sessionStorage.setItem("soleTheoryOrder", JSON.stringify(order));
      clearCart();
      navigate("/success");
    }, 1000);
  };

  if (cart.length === 0) {
    return (
      <main className="checkout-page">
        <h2>Your bag is empty</h2>
        <Link to="/">Continue shopping</Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <Link to="/bag" className="back-button">
        <ArrowLeft size={18} /> Back to bag
      </Link>

      <div className="checkout-heading">
        <p className="section-label">ALMOST YOURS</p>
        <h1>Checkout.</h1>
        <p>Complete your details to place your order.</p>
      </div>

      <form onSubmit={handlePlaceOrder} className="checkout-layout">
        <div className="checkout-details">
          <section className="checkout-section">
            <h2>01. Delivery details</h2>

            <label>
              Full name
              <input
                name="name"
                value={address.name}
                onChange={handleAddressChange}
                placeholder="Enter your full name"
              />
            </label>

            <label>
              Mobile number
              <input
                name="phone"
                value={address.phone}
                onChange={handleAddressChange}
                placeholder="10-digit mobile number"
                maxLength="10"
                inputMode="numeric"
              />
            </label>

            <div className="checkout-input-row">
              <label>
                PIN code
                <input
                  name="pincode"
                  value={address.pincode}
                  onChange={handleAddressChange}
                  placeholder="6-digit PIN"
                  maxLength="6"
                  inputMode="numeric"
                />
              </label>

              <label>
                City
                <input
                  name="city"
                  value={address.city}
                  onChange={handleAddressChange}
                  placeholder="Your city"
                />
              </label>
            </div>

            <label>
              Full address
              <textarea
                name="fullAddress"
                value={address.fullAddress}
                onChange={handleAddressChange}
                placeholder="House number, street, area..."
                rows="4"
              />
            </label>
          </section>

          <section className="checkout-section">
            <h2>02. Payment method</h2>

            <div className="payment-options">
              <label className={paymentMethod === "UPI" ? "payment-selected" : ""}>
                <input
                  type="radio"
                  value="UPI"
                  checked={paymentMethod === "UPI"}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                />
                <Smartphone size={20} />
                UPI
              </label>

              <label className={paymentMethod === "Card" ? "payment-selected" : ""}>
                <input
                  type="radio"
                  value="Card"
                  checked={paymentMethod === "Card"}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                />
                <CreditCard size={20} />
                Card
              </label>

              <label className={paymentMethod === "COD" ? "payment-selected" : ""}>
                <input
                  type="radio"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                />
                <Wallet size={20} />
                Cash on delivery
              </label>
            </div>

            <p className="payment-note">
              Demo checkout: payment is simulated. No actual payment will be charged.
            </p>
          </section>

          {error && <p className="checkout-error">{error}</p>}

          <button
            type="submit"
            className="place-order-button"
            disabled={loading}
          >
            {loading ? "PLACING ORDER..." : `PLACE ORDER · ${formatPrice(totalAmount)}`}
          </button>
        </div>

        <aside className="checkout-summary">
          <h2>Order summary</h2>

          {cart.map((item) => (
            <div className="checkout-product" key={`${item.id}-${item.size}`}>
              <img src={item.image} alt={item.name} />

              <div>
                <strong>{item.name}</strong>
                <p>Size: {item.size} · Qty: {item.quantity}</p>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </div>
            </div>
          ))}

          <div className="summary-line">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="summary-line">
            <span>Coupon discount</span>
            <span>-{formatPrice(couponDiscount)}</span>
          </div>

          <div className="summary-line">
            <span>Delivery</span>
            <span>{deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}</span>
          </div>

          <div className="summary-total">
            <span>Total payable</span>
            <strong>{formatPrice(totalAmount)}</strong>
          </div>
        </aside>
      </form>
    </main>
  );
}

export default Checkout;
