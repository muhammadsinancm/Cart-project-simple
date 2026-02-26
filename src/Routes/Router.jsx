import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RouterPath from "../RouterPath/RouterPath";
import Cart from "../Cart/Cart";
import Datas from "../Datas/Datas";

function Router() {
  const route = createBrowserRouter([
    {
      path: "/",
      element: <Datas />,
    },
    {
      path: "/First",
      element: <RouterPath />,
    },
  ]);

  return <RouterProvider router={route} />;
}


export default Router;
