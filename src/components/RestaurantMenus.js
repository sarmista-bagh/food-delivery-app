import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Shimmer from "./Shimmer";
import "./RestaurantMenus.css";
import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";

const RestaurantMenus = () => {
    const { resId } = useParams(); // get restaurantId from URL
    const [menuData, setMenuData] = useState(null);
    const [openCategory, setOpenCategory] = useState(null);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        fetchMenu();
    }, [resId]);

    const fetchMenu = async () => {
        try {
            const data = await fetch(
                `https://corsproxy.io/?https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.3924982&lng=78.46796379999999&restaurantId=${resId}&submitAction=ENTER`
            );
            const json = await data.json();

            // find restaurant info
            const restaurantInfo = json?.data?.cards?.find(
                (c) => c.card?.card?.info?.name
            )?.card?.card?.info;

            // find categories
            const categories =
                json?.data?.cards
                    ?.find((c) => c.groupedCard)
                    ?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
                        (c) => c.card?.card?.title
                    )
                    .map((c) => c.card.card) || [];

            setMenuData({ restaurantInfo, categories });
        } catch (err) {
            console.error("Menu fetch error:", err);
        }
    };

    //Add to Cart

    // const addToCart = (item) => {
    //     setCart((prev) => [...prev, item]);
    // };

    const dispatch = useDispatch();

    const handleAddItem = (item) => {
        //Dispatch an action
        dispatch(addItem(item));
    }

    if (!menuData) return <Shimmer />;

    const { restaurantInfo, categories } = menuData;

    return (
        <div className="menu-container">
            {/* Restaurant Header */}
            <div className="menu-header">
                <h1 className="restaurant-name">{restaurantInfo?.name}</h1>
                <p className="restaurant-cuisines">
                    {restaurantInfo?.cuisines?.join(", ")}
                </p>
                <div className="menu-meta">
                    <span>⭐ {restaurantInfo?.avgRating}</span>
                    <span>💰 {restaurantInfo?.costForTwoMessage}</span>
                    {/** <span>⏱️ {restaurantInfo?.sla?.deliveryTime} mins</span> */}
                </div>
            </div>

            {/* Accordion Categories */}
            <div className="menu-categories">
                {categories.map((cat, idx) => (
                    <div key={idx} className="menu-category">
                        <h2
                            className="accordion-header"
                            onClick={() =>
                                setOpenCategory(openCategory === idx ? null : idx)
                            }
                        >
                            {cat.title} {openCategory === idx ? "▲" : "▼"}
                        </h2>

                        {openCategory === idx && (
                            <div className="accordion-content">
                                {cat.itemCards?.map((item) => {
                                    const info = item.card.info;
                                    const price = (info.price || info.defaultPrice) / 100;
                                    return (
                                        <div key={info.id} className="menu-card">
                                            <img
                                                src={
                                                    info.imageId
                                                        ? `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300/${info.imageId}`
                                                        : "https://via.placeholder.com/150"
                                                }
                                                alt={info.name}
                                                className="menu-img"
                                            />
                                            <div className="menu-details">
                                                <h3>{info.name}</h3>
                                                <p>₹{price}</p>
                                                <p className="desc">{info.description}</p>
                                                <p>{info.isVeg ? "🌱 Veg" : "🍗 Non-Veg"}</p>
                                                <button
                                                    className="add-btn"
                                                    onClick={() => handleAddItem(item)}
                                                >
                                                    ADD +
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Sticky Cart Bar */}
            {cart.length > 0 && (
                <div className="cart-bar">
                    <span>{cart.length} items in cart</span>
                    <span>
                        ₹
                        {cart.reduce(
                            (sum, item) =>
                                sum + (item.price || item.defaultPrice) / 100,
                            0
                        )}
                    </span>
                    <button className="view-cart-btn">View Cart</button>
                </div>
            )}
        </div>
    );
};

export default RestaurantMenus;




// <button
//     className="add-btn"
//     onClick={() => addToCart(info)}
// >
//     ADD +
// </button>