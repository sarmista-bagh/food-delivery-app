import React, { useState } from "react";
import "./adminPanel.css";

// Import your existing components
import Cart from "../components/Cart";
import PlaceOrder from "../components/PlaceOrder";
import RestaurantMenus from "../components/RestaurantMenus";
import About from "../components/About";
import Body from "../components/Body";

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState("dashboard");

    const renderContent = () => {
        switch (activeTab) {
            case "dashboard":
                return (
                    <section>
                        <h1>📊 Admin Dashboard</h1>
                        <p>Welcome to the Admin Panel. Select a section to manage.</p>
                    </section>
                );
            case "cart":
                return <Cart />;
            case "placeOrder":
                return <PlaceOrder />;
            case "menus":
                return <RestaurantMenus />;
            case "about":
                return <About />;
            case "body":
                return <Body />;
            default:
                return <p>Select a section from the sidebar.</p>;
        }
    };

    return (
        <div className="admin-container">
            <aside className="sidebar">
                <h2 className="logo">⚙️ Admin Panel</h2>
                <ul className="nav-list">
                    <li onClick={() => setActiveTab("dashboard")}>Dashboard</li>
                    <li onClick={() => setActiveTab("cart")}>Cart</li>
                    <li onClick={() => setActiveTab("placeOrder")}>Place Order</li>
                    <li onClick={() => setActiveTab("menus")}>Menus</li>
                    <li onClick={() => setActiveTab("about")}>About</li>
                    <li onClick={() => setActiveTab("body")}>Body</li>
                </ul>
            </aside>
            <main className="main-content">{renderContent()}</main>
        </div>
    );
};

export default AdminPanel;
