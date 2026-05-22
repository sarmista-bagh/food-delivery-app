import { useState, useEffect } from "react";
import { CDN_URL } from "../utils/constant";

const useRestaurantMenu = (resId) => {
    const [items, setItems] = useState([]);
    const [restaurantName, setRestaurantName] = useState("");
    const [cuisines, setCuisines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!resId) {
            setLoading(false);
            return;
        }
        useEffect(() => {
            console.log("Updated items:", items);
        }, [items]);

        const controller = new AbortController();

        const fetchMenu = async () => {
            try {
                setLoading(true);

                const res = await fetch(
                    `http://localhost:5000/menu/${resId}`,
                    { signal: controller.signal }
                );

                const data = await res.json();

                const cards = data?.data?.cards || [];

                // ✅ Restaurant Info
                const info =
                    cards.find(c => c?.card?.card?.info)
                        ?.card?.card?.info;

                setRestaurantName(info?.name ?? "Unknown Restaurant");
                setCuisines(info?.cuisines ?? []);

                // ✅ REGULAR menu cards
                const regularCards =
                    cards.find(c => c?.groupedCard)
                        ?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

                // ✅ Extract ItemCategory blocks (IMPORTANT PART)
                const itemCategories = regularCards
                    .map(c => c?.card?.card)
                    .filter(
                        block =>
                            block?.["@type"] ===
                            "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
                    );

                console.log("categories:", itemCategories);

                // ✅ Flatten items with category title ("Recommended", etc.)
                const itemsList = itemCategories.flatMap(category => {
                    const title = category?.title;

                    return (category?.itemCards || []).map(item => {
                        const info = item?.card?.info;

                        return {
                            id: info?.id,
                            name: info?.name,
                            price: (info?.price || info?.defaultPrice) / 100,
                            description: info?.description,
                            imageUrl: info?.imageId
                                ? CDN_URL + info.imageId
                                : null,
                            category: title, // 👈 THIS gives "Recommended"
                        };
                    });
                });

                setItems(itemsList);
                setError(null);

            } catch (err) {
                if (err.name !== "AbortError") {
                    console.error(err);
                    setError("Failed to load menu");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchMenu();

        return () => controller.abort();
    }, [resId]);

    return { items, restaurantName, cuisines, loading, error };
};

export default useRestaurantMenu;