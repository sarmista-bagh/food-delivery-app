

import Header from "./Header";


import { Outlet } from "react-router-dom";

/* *Header
  -Logo
  -Nav items
 *Body
 -Search
 -RestaurantContainer
 -RestaurantCard
*Footer
-Copyright
-Links
-Address
-Contact  
 */




export const AppLayout = () => {
    return (
        <div>
            <Header />
            <Outlet />

        </div>

    )


}










