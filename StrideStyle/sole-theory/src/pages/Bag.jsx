
import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

function Bag() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    updateSize,
    subtotal,
    totalMRP,
    productDiscount,
    deliveryFee,
    couponDiscount,
    totalAmount,
    appliedCoupon,
    setAppliedCoupon
  } = useCart();

  const formatPrice = amount =>
    `₹${Math.round(amount).toLocaleString("en-IN")}`;

  if (cart.length === 0) {
    return (
      <main className="bag-page empty-bag">
        <h1>YOUR BAG IS EMPTY.</h1>
        <p>Looks like you haven't found your perfect pair yet.</p>
        <Link to="/" className="hero-button">
          CONTINUE SHOPPING →
        </Link>
      </main>
    );
  }

  return (
    <main className="bag-page">

      <div className="bag-heading">
        <p className="eyebrow">YOUR SELECTION</p>
        <h1>THE BAG.</h1>
        <p>{cart.length} DIFFERENT ITEMS</p>
      </div>

      <div className="bag-layout">

        <section className="bag-items">

          {cart.map(item => (
            <div className="bag-item" key={`${item.id}-${item.size}`}>

              <img src={item.image} alt={item.name} />

              <div className="bag-item-details">
                <p className="product-brand">{item.brand}</p>
                <h3>{item.name}</h3>

                <p>Size: {item.size}</p>

                <select
                  value={item.size}
                  onChange={e =>
                    updateSize(
                      item.id,
                      item.size,
                      Number(e.target.value)
                    )
                  }
                  aria-label={`Change size for ${item.name}`}
                >
                  {item.sizes.map(size => (
                    <option key={size} value={size}>
                      UK {size}
                    </option>
                  ))}
                </select>

                <div className="quantity-control">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.size,
                        item.quantity - 1
                      )
                    }
                    disabled={item.quantity === 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.size,
                        item.quantity + 1
                      )
                    }
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-button"
                  onClick={() =>
                    removeFromCart(item.id, item.size)
                  }
                >
                  <Trash2 size={15} /> REMOVE
                </button>
              </div>

              <strong>{formatPrice(item.price * item.quantity)}</strong>

            </div>
          ))}

          <Link to="/" className="continue-link">
            ← CONTINUE SHOPPING
          </Link>

        </section>

        <aside className="price-summary">

          <h2>PRICE DETAILS</h2>

          <div className="summary-row">
            <span>Total MRP</span>
            <span>{formatPrice(totalMRP)}</span>
          </div>

          <div className="summary-row saving">
            <span>Product Discount</span>
            <span>-{formatPrice(productDiscount)}</span>
          </div>

          <div className="summary-row">
            <span>Coupon Discount</span>
            <span>-{formatPrice(couponDiscount)}</span>
          </div>

          <div className="summary-row">
            <span>Delivery Fee</span>
            <span>
              {deliveryFee === 0 ? "FREE" : formatPrice(deliveryFee)}
            </span>
          </div>

          <div className="coupon-applied">
            {appliedCoupon ? (
              <>
                <span>Applied: {appliedCoupon.code}</span>
                <button onClick={() => setAppliedCoupon(null)}>
                  REMOVE
                </button>
              </>
            ) : (
              <Link to="/coupons">APPLY COUPON →</Link>
            )}
          </div>

          {subtotal < 999 && (
            <p className="delivery-message">
              Add {formatPrice(999 - subtotal)} more for free delivery.
            </p>
          )}

          <div className="summary-total">
            <strong>AMOUNT PAYABLE</strong>
            <strong>{formatPrice(totalAmount)}</strong>
          </div>

          <p className="saving-message">
            You're saving {formatPrice(productDiscount + couponDiscount)}!
          </p>

          <Link to="/checkout" className="checkout-button">
            PROCEED TO CHECKOUT →
          </Link>

        </aside>

      </div>

    </main>
  );
}

export default Bag;
