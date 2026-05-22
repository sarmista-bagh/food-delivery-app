import { createBrowserRouter } from "react-router-dom"

import About from "./About";
import Contacts from "./Contacts";
import Error from "./Error";
import Body from "./Body";
import { AppLayout } from "./App";
import { Suspense, lazy } from "react";

import RestaurantMenus from "../components/RestaurantMenus"
import Shimmer from "./Shimmer";
import Cart from "./Cart";
import PlaceOrder from "./PlaceOrder";
import AdminPanel from "./AdminPanel";


const Grocery = lazy(() => import("../components/Grocery"))
const routerApp = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        errorElement: <Error />,
        children: [
            { index: true, element: <Body /> },
            { path: "/about", element: <About /> },
            { path: "/contact", element: <Contacts /> },
            {
                path: "/restaurants/:resId",
                element: <RestaurantMenus />,
            },
            {
                path: "/grocery",
                element: <Suspense fallback={<Shimmer />}>
                    <Grocery />
                </Suspense>
            },
            {
                path: "/cart",
                element: <Cart />
            },
            {
                path: "/order",
                element: <PlaceOrder />
            },
            {
                path: "/admin", // ✅ New Admin route
                element: <AdminPanel />
            },
        ],
    },
]);

export default routerApp;