import { useState, useEffect } from "react";

const useRestaurantMenu = (resId) => {

    const [items, setItems] = useState([]);
    const [restaurantName, setRestaurantName] = useState("");
    const [cuisines, setCuisines] = useState([]);

    useEffect(() => {

        const fetchMenu = async () => {
            try {
                const res = await fetch(`http://localhost:5000/menu/${resId}`);
                const data = await res.json();

                const info =
                    data?.data?.cards
                        ?.find(c => c?.card?.card?.info)
                        ?.card?.card?.info;

                setRestaurantName(info?.name || "Restaurant");
                setCuisines(info?.cuisines || []);

                // NOTE: items not handled in your API yet, so leaving empty

            } catch (err) {
                console.log(err);
            }
        };

        fetchMenu();

    }, [resId]);

    return { items, restaurantName, cuisines };
};

export default useRestaurantMenu;





import React from "react";
import { useParams } from "react-router-dom";
import Shimmer from "./Shimmer";
import "../../index.css";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = () => {
    const { resId } = useParams();

    // ✅ Correct usage of hook
    const { items, restaurantName, cuisines } = useRestaurantMenu(resId);

    // ✅ Loading state
    if (!items || items.length === 0) return <Shimmer />;

    return (
        <div className="menu-container">
            {/* Restaurant Header */}
            <div className="menu-header">
                <h1 className="menu-title">🍽️ {restaurantName}</h1>

                <p className="menu-cuisines">
                    {cuisines.join(", ")}
                </p>
            </div>

            {/* Menu List */}
            <div className="menu-list">
                {items.map(({ id, name, price, defaultPrice }) => (
                    <div key={id} className="menu-card">
                        <div className="menu-card-left">
                            <h3 className="menu-item-name">{name}</h3>
                        </div>

                        <div className="menu-card-right">
                            <p className="menu-item-price">
                                ₹{(price ?? defaultPrice ?? 0) / 100}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RestaurantMenu;