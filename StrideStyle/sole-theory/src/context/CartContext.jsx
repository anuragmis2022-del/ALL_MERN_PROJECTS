
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("soleTheoryCart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    const savedCoupon = localStorage.getItem("soleTheoryCoupon");

    return savedCoupon ? JSON.parse(savedCoupon) : null;
  });

  // Save cart whenever cart changes
  useEffect(() => {
    localStorage.setItem("soleTheoryCart", JSON.stringify(cart));
  }, [cart]);

  // Save applied coupon
  useEffect(() => {
    localStorage.setItem(
      "soleTheoryCoupon",
      JSON.stringify(appliedCoupon)
    );
  }, [appliedCoupon]);

  // Add product to cart
  const addToCart = (product, size) => {
    const existingItem = cart.find(
      item => item.id === product.id && item.size === size
    );

    if (existingItem) {
      setCart(previousCart =>
        previousCart.map(item =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart(previousCart => [
        ...previousCart,
        {
          ...product,
          size,
          quantity: 1
        }
      ]);
    }
  };

  // Remove product
  const removeFromCart = (id, size) => {
    setCart(previousCart =>
      previousCart.filter(
        item => !(item.id === id && item.size === size)
      )
    );
  };

  // Update quantity
  const updateQuantity = (id, size, quantity) => {
    if (quantity < 1) return;

    setCart(previousCart =>
      previousCart.map(item =>
        item.id === id && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Change shoe size
  const updateSize = (id, oldSize, newSize) => {
    if (oldSize === newSize) return;

    setCart(previousCart => {
      const selectedItem = previousCart.find(
        item => item.id === id && item.size === oldSize
      );

      if (!selectedItem) return previousCart;

      const duplicateItem = previousCart.find(
        item => item.id === id && item.size === newSize
      );

      if (duplicateItem) {
        return previousCart
          .filter(item => !(item.id === id && item.size === oldSize))
          .map(item =>
            item.id === id && item.size === newSize
              ? {
                  ...item,
                  quantity: item.quantity + selectedItem.quantity
                }
              : item
          );
      }

      return previousCart.map(item =>
        item.id === id && item.size === oldSize
          ? { ...item, size: newSize }
          : item
      );
    });
  };

  // Calculate total quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate subtotal
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Calculate total MRP
  const totalMRP = cart.reduce(
    (total, item) => total + item.mrp * item.quantity,
    0
  );

  // Product discount
  const productDiscount = totalMRP - subtotal;

  // Delivery fee
  const deliveryFee = subtotal === 0 || subtotal >= 999 ? 0 : 49;

  // Coupon discount
  const couponDiscount = appliedCoupon
    ? appliedCoupon.type === "flat"
      ? Math.min(appliedCoupon.value, subtotal)
      : Math.min(
          (subtotal * appliedCoupon.value) / 100,
          appliedCoupon.maxDiscount
        )
    : 0;

  // Final payable amount
  const totalAmount = Math.max(
    0,
    subtotal - couponDiscount + deliveryFee
  );

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    updateSize,
    cartCount,
    subtotal,
    totalMRP,
    productDiscount,
    deliveryFee,
    couponDiscount,
    totalAmount,
    appliedCoupon,
    setAppliedCoupon,
    clearCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
