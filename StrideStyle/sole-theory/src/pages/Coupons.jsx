
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Tag, CheckCircle, Ticket } from "lucide-react";
import coupons from "../data/coupons";
import { useCart } from "../context/CartContext";

function formatPrice(amount) {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function getDiscount(coupon, subtotal) {
  if (subtotal < coupon.minOrder) return 0;

  if (coupon.type === "flat") {
    return Math.min(coupon.value, subtotal);
  }

  if (coupon.type === "percent") {
    return Math.min(
      (subtotal * coupon.value) / 100,
      coupon.maxDiscount
    );
  }

  return 0;
}

function Coupons() {
  const navigate = useNavigate();

  const {
    subtotal,
    appliedCoupon,
    setAppliedCoupon,
  } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [error, setError] = useState("");

  const applyCoupon = (coupon) => {
    if (subtotal < coupon.minOrder) {
      setError(
        `Add products worth ${formatPrice(
          coupon.minOrder - subtotal
        )} more to use this coupon.`
      );
      return;
    }

    setAppliedCoupon(coupon);
    setError("");
    navigate("/bag");
  };

  const handleManualApply = () => {
    const enteredCode = couponCode.trim().toUpperCase();

    if (!enteredCode) {
      setError("Please enter a coupon code.");
      return;
    }

    const matchedCoupon = coupons.find(
      (coupon) => coupon.code.toUpperCase() === enteredCode
    );

    if (!matchedCoupon) {
      setError("Invalid coupon code. Please try another one.");
      return;
    }

    applyCoupon(matchedCoupon);
  };

  return (
    <main className="coupons-page">
      <button
        className="back-button"
        onClick={() => navigate("/bag")}
      >
        <ArrowLeft size={18} />
        Back to Bag
      </button>

      <div className="coupons-heading">
        <span className="section-label">EXCLUSIVE OFFERS</span>
        <h1>MAKE YOUR PAIR<br />MORE REWARDING.</h1>
        <p>
          Choose an offer and save more on your favourite sneakers.
        </p>
      </div>

      <div className="coupon-input-section">
        <div className="coupon-input-heading">
          <Tag size={20} />
          <h3>Have a coupon code?</h3>
        </div>

        <div className="coupon-input-row">
          <input
            type="text"
            placeholder="Enter coupon code"
            value={couponCode}
            onChange={(e) => {
              setCouponCode(e.target.value.toUpperCase());
              setError("");
            }}
          />

          <button onClick={handleManualApply}>
            APPLY
          </button>
        </div>

        {error && <p className="coupon-error">{error}</p>}
      </div>

      <div className="available-coupons-heading">
        <h2>AVAILABLE OFFERS</h2>
        <span>{coupons.length} OFFERS</span>
      </div>

      <div className="coupon-list">
        {coupons.map((coupon) => {
          const eligible = subtotal >= coupon.minOrder;
          const discount = getDiscount(coupon, subtotal);

          const isApplied =
            appliedCoupon?.code === coupon.code;

          return (
            <div
              className={`coupon-card ${
                !eligible ? "coupon-disabled" : ""
              }`}
              key={coupon.code}
            >
              <div className="coupon-icon">
                <Ticket size={25} />
              </div>

              <div className="coupon-details">
                <h3>{coupon.code}</h3>

                <h4>
                  {coupon.type === "flat"
                    ? `${formatPrice(coupon.value)} OFF`
                    : `${coupon.value}% OFF`}
                </h4>

                <p>
                  Minimum order: {formatPrice(coupon.minOrder)}
                </p>

                {coupon.type === "percent" && (
                  <p>
                    Maximum discount: {formatPrice(coupon.maxDiscount)}
                  </p>
                )}

                <small>Valid until {coupon.expiry}</small>

                {!eligible && (
                  <p className="coupon-requirement">
                    Add {formatPrice(coupon.minOrder - subtotal)} more
                    to unlock this offer.
                  </p>
                )}

                {eligible && (
                  <p className="coupon-savings">
                    You save {formatPrice(discount)}
                  </p>
                )}
              </div>

              <div className="coupon-action">
                {isApplied ? (
                  <span className="coupon-applied">
                    <CheckCircle size={16} />
                    APPLIED
                  </span>
                ) : (
                  <button
                    disabled={!eligible}
                    onClick={() => applyCoupon(coupon)}
                  >
                    APPLY
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}

export default Coupons;
