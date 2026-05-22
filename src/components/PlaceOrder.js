import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../utils/cartSlice";
import "./placeOrder.css";

const PlaceOrder = () => {
    const items = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();
    const [address, setAddress] = useState("");
    const [payment, setPayment] = useState("");
    const [accountNumber, setAccountNumber] = useState("");
    const [orderPlaced, setOrderPlaced] = useState(false);

    const totalPrice = items.reduce((sum, item) => {
        const info = item.card.info;
        return sum + (info.price || info.defaultPrice) / 100;
    }, 0);

    const handlePlaceOrder = () => {
        if (!address || !payment) {
            alert("⚠️ Please enter address and select payment method.");
            return;
        }
        if (payment === "Online" && !accountNumber) {
            alert("⚠️ Please enter your account number for online payment.");
            return;
        }
        setOrderPlaced(true);
        dispatch(clearCart());
    };

    if (orderPlaced) {
        return (
            <div className="success-box">
                <h2>🎉 Order Placed Successfully!</h2>
                <p>Your food is on the way 🚚</p>
            </div>
        );
    }

    return (
        <div className="order-container">
            <h1 className="order-title">📦 Place Your Order</h1>

            {items.length === 0 ? (
                <p className="empty-msg">Your cart is empty. Add items to place an order!</p>
            ) : (
                <>
                    <div className="order-items">
                        {items.map((item, index) => {
                            const info = item.card.info;
                            const price = (info.price || info.defaultPrice) / 100;
                            return (
                                <div key={index} className="order-card">
                                    <img
                                        src={
                                            info.imageId
                                                ? `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_120/${info.imageId}`
                                                : "https://via.placeholder.com/100"
                                        }
                                        alt={info.name}
                                        className="order-img"
                                    />
                                    <div className="order-details">
                                        <h3>{info.name}</h3>
                                        <p>₹{price}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="order-section">
                        <h2>Delivery Address</h2>
                        <textarea
                            className="address-box"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Enter your delivery address..."
                        ></textarea>
                    </div>

                    <div className="order-section">
                        <h2>Payment Method</h2>
                        <div className="payment-options">
                            <label>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="COD"
                                    onChange={(e) => setPayment(e.target.value)}
                                /> Cash on Delivery
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="Online"
                                    onChange={(e) => setPayment(e.target.value)}
                                /> Online Payment
                            </label>
                        </div>

                        {payment === "Online" && (
                            <div className="account-box">
                                <input
                                    type="text"
                                    value={accountNumber}
                                    onChange={(e) => setAccountNumber(e.target.value)}
                                    placeholder="Enter your account number"
                                />
                            </div>
                        )}
                    </div>

                    <div className="order-summary">
                        <p className="total">Total: ₹{totalPrice}</p>
                        <button className="btn place-order" onClick={handlePlaceOrder}>
                            Place Order
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default PlaceOrder;
