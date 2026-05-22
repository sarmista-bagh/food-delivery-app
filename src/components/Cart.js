import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, clearCart } from "../utils/cartSlice";
import "../components/Cart.css";
import { Link } from "react-router-dom";

const Cart = () => {
    const items = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const totalPrice = items.reduce((sum, item) => {
        const info = item.card.info;
        return sum + (info.price || info.defaultPrice) / 100;
    }, 0);

    const handlePlaceOrder = () => {
        alert("🎉 Order placed successfully! Thank you for ordering.");
        dispatch(clearCart());
    };

    return (
        <div className="cart-container">
            <h1 className="cart-title">🛒 Your Cart</h1>

            {items.length === 0 ? (
                <p className="empty-msg">Your cart is empty. Add Item to the cart!</p>
            ) : (
                <>
                    <div className="cart-grid">
                        {items.map((item, index) => {
                            const info = item.card.info;
                            const price = (info.price || info.defaultPrice) / 100;
                            return (
                                <div key={index} className="cart-card">
                                    <img
                                        src={
                                            info.imageId
                                                ? `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_250/${info.imageId}`
                                                : "https://via.placeholder.com/150"
                                        }
                                        alt={info.name}
                                        className="cart-img"
                                    />
                                    <div className="cart-details">
                                        <h3>{info.name}</h3>
                                        <p className="desc">{info.description}</p>
                                        <p className="price">₹{price}</p>
                                        <p className="veg-status">
                                            {info.isVeg ? "🌱 Veg" : "🍗 Non-Veg"}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="cart-summary">
                        <p className="total">Total: ₹{totalPrice}</p>
                        <div className="summary-actions">
                            <button className="btn danger" onClick={() => dispatch(removeItem())}>
                                Remove Last
                            </button>
                            <button className="btn clear" onClick={() => dispatch(clearCart())}>
                                Clear Cart
                            </button>
                            <Link to="/order" className="btn checkout" onClick={handlePlaceOrder}>
                                Place Order
                            </Link>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;
