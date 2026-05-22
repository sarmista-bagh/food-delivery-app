import { useContext } from "react";
import { CDN_URL } from "../utils/constant.js";

import { FaStar } from "react-icons/fa";
import userContext from "../utils/userContext.js";

const RestaurantCard = ({ resData }) => {

    const {
        name,
        cuisines,
        avgRating,
        costForTwo,
        cloudinaryImageId,
        sla,
    } = resData?.info


    const { loggedInUser } = useContext(userContext);


    return (
        <div className="container">
            <div className="card-logo">
                <img
                    src={CDN_URL + cloudinaryImageId}
                    alt="food-image"
                />

            </div>
            <div className="res-body">
                <h4>{name}</h4>
                <h5>{cuisines?.join(", ")}</h5>
                <h5 className="rating">
                    <FaStar color="gold" /> {avgRating}
                </h5>
                <h5>{costForTwo}</h5>
                <h5>{sla?.deliveryTime} min</h5>
                <h5>User:{loggedInUser}</h5>
            </div>
        </div>
    )
}

//


export const withPromotedLevel = (RestaurantCard) => {
    return (props) => {
        return (
            <div className="card-wrapper">
                <label className="promoted-badge">Promoted</label>
                <RestaurantCard {...props} />
            </div>

        )
    }
}

export default RestaurantCard;



