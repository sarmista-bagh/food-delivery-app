
import { useEffect, useState } from "react";

import RestaurantCard, { withPromotedLevel } from "./RestaurantCard";
import "/index.css";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
const Body = () => {
    const [listOfRestaurants, setListOfRestaurants] = useState([]);

    const [filteredRestaurants, setFilteredRestaurants] = useState([])

    const [searchText, setSearchText] = useState("");

    const onlineStatus = useOnlineStatus();

    //Promoted Restaurant

    const RestaurantCardPromoted = withPromotedLevel(RestaurantCard);

    console.log(listOfRestaurants);

    useEffect(() => {
        fetchData();
        console.log("UseEffect");

    }, []);

    const fetchData = async () => {
        const data = await fetch("https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING");
        const json = await data.json();
        //console.log(json);
        //Optional Chaning

        const restaurants =
            json?.data?.cards?.find(
                (card) =>
                    card?.card?.card?.gridElements?.infoWithStyle?.restaurants
            )?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

        setListOfRestaurants(restaurants);
        setFilteredRestaurants(restaurants);


        //setListOfRestaurants(json?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        //setFilteredRestaurants(json?.data?.cards?.[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);

        console.log("fetchcall");

    }



    if (onlineStatus === false)
        return (
            <h1>Look like you're offline!! please check your online status....</h1>
        )

    return !listOfRestaurants || listOfRestaurants.length === 0 ? <Shimmer /> : (
        <div className="card-container">
            <div className="search">
                <div className="text-search">
                    <input type="text" value={searchText} onChange={(e) => { setSearchText(e.target.value) }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                const filtered = listOfRestaurants.filter((res) =>
                                    res?.info?.name?.toLowerCase().includes(searchText.toLowerCase())
                                );
                                setFilteredRestaurants(filtered);
                            }
                        }}
                    />
                    <button className="text-btn"
                        onClick={() => {
                            const filterSearchText = listOfRestaurants.filter((res) => {
                                return res?.info?.name?.toLowerCase().includes(searchText.toLowerCase());
                            })
                            setFilteredRestaurants(filterSearchText);
                        }}
                    >Search</button>
                </div>
                <div className="filter-btn">
                    <button
                        onClick={() => {
                            const filteredList = listOfRestaurants.filter((res) => {
                                return res?.info?.avgRating > 4.2;

                            });


                            { }

                            //console.log(filterList);
                            setFilteredRestaurants(filteredList);
                        }}
                    >
                        Top Rated Restaurants
                    </button>
                </div>
            </div>
            <div className="restaurant-card">
                {
                    filteredRestaurants?.map((restaurant, index) => (
                        <Link
                            key={restaurant?.info?.id}
                            to={"/restaurants/" + restaurant.info.id}
                        >
                            {
                                restaurant?.info?.differentiatedUi?.displayType ===
                                    "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT" && index < 3
                                    ? <RestaurantCardPromoted resData={restaurant} />
                                    : <RestaurantCard resData={restaurant} />
                            }
                        </Link>
                    ))
                }


            </div>

        </div>
    )
}
export default Body;