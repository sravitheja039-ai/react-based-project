import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./Header";
import Body from "./Body";
import RestuarantCard from "./RestuarantCard";
import {createBrowserRouter, Outlet, RouterProvider} from "react-router-dom"
import About from "./About";
import Contact from "./Contact";
import Error from "./Eror";
import RestaurantMenu from "./ResturantMenu";
import {Provider} from "react-redux"
import Appstore from "./utils/Appstore";

const AppLayout = () => {
  return (
    <Provider store={Appstore}>

   
    <div className="app">
      <Header />
      <Outlet />
    </div>
     </Provider>
  );
};

const appRouter=createBrowserRouter([
  {
    path:"/",
    element:<AppLayout />,
    children:[{
      
      path:"/",
      element:<Body />
    },{
    path:"/about",
    element:<About/>,
  },
  {
    path:"/contact",
    element:<Contact />,
  },{
    path: "/restaurant/:id",
    element:<RestaurantMenu />
  }],
    errorElement:<Error />

  }
  
])

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter}/>);