import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import routerApp from "./routerApp";
import "../../index.css";

import { Provider } from "react-redux";
import appStore from "../utils/appStore";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
    <Provider store={appStore

    }>
        <RouterProvider router={routerApp} />
    </Provider>
);