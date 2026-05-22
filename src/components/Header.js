import { useContext } from "react";
import { LOGO_URL } from "../utils/constant";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import userContext from "../utils/userContext";
import { useSelector } from "react-redux";

const Header = () => {

    const cartItems = useSelector((store) => store.cart.items);
    const onlineStatus = useOnlineStatus();

    return (
        <div className="header">
            <div className="logo-container">
                <img src={LOGO_URL} alt="foodlogo" />
            </div>
            <div className="nav-items">
                <ul>
                    <li>
                        online status: {onlineStatus ? "🟢 Online" : "🔴 Offline"}
                    </li>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About us</Link></li>
                    <li><Link to="/contact">Contact us</Link></li>
                    <li><Link to="/grocery">Grocery</Link></li>
                    <li><Link to="/cart">Cart ({cartItems.length} items)</Link></li>
                    <li><Link to="/admin">⚙️ Admin Panel</Link></li>
                </ul>
            </div>

        </div>
    );
};

export default Header;
