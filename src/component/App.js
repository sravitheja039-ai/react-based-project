import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./Header";
import Body from "./Body";
import RestuarantCard from "./RestuarantCard";



const resList = [
  {
    id: 1,
    name: "Meghana Foods",
    cuisines: ["Biryani", "Andhra", "North Indian"],
    avgRating: 4.5,
    costForTwo: "₹400 for two",
    deliveryTime: "30 mins",
    areaName: "Koramangala",
    cloudinaryImageId: "https://picsum.photos/300/200?random=1",
  },
  {
    id: 2,
    name: "Pizza Hut",
    cuisines: ["Pizza", "Italian", "Fast Food"],
    avgRating: 4.2,
    costForTwo: "₹600 for two",
    deliveryTime: "35 mins",
    areaName: "Indiranagar",
    cloudinaryImageId: "https://picsum.photos/300/200?random=2",
  },
  {
    id: 3,
    name: "KFC",
    cuisines: ["Burger", "Chicken", "Fast Food"],
    avgRating: 4.3,
    costForTwo: "₹500 for two",
    deliveryTime: "25 mins",
    areaName: "BTM Layout",
    cloudinaryImageId: "https://picsum.photos/300/200?random=3",
  },
  {
    id: 4,
    name: "Domino's Pizza",
    cuisines: ["Pizza", "Italian"],
    avgRating: 4.1,
    costForTwo: "₹450 for two",
    deliveryTime: "28 mins",
    areaName: "Jayanagar",
    cloudinaryImageId: "https://picsum.photos/300/200?random=4",
  },
  {
    id: 5,
    name: "Burger King",
    cuisines: ["Burger", "Beverages"],
    avgRating: 4.0,
    costForTwo: "₹350 for two",
    deliveryTime: "22 mins",
    areaName: "HSR Layout",
    cloudinaryImageId: "https://picsum.photos/300/200?random=5",
  },
  {
    id: 6,
    name: "A2B",
    cuisines: ["South Indian", "Chinese", "North Indian"],
    avgRating: 4.4,
    costForTwo: "₹300 for two",
    deliveryTime: "20 mins",
    areaName: "Malleshwaram",
    cloudinaryImageId: "https://picsum.photos/300/200?random=6",
  },
  {
    id: 7,
    name: "Empire Restaurant",
    cuisines: ["Biryani", "Chinese", "Indian"],
    avgRating: 4.2,
    costForTwo: "₹450 for two",
    deliveryTime: "32 mins",
    areaName: "MG Road",
    cloudinaryImageId: "https://picsum.photos/300/200?random=7",
  },
  {
    id: 8,
    name: "Cafe Coffee Day",
    cuisines: ["Coffee", "Desserts", "Snacks"],
    avgRating: 4.3,
    costForTwo: "₹500 for two",
    deliveryTime: "18 mins",
    areaName: "Whitefield",
    cloudinaryImageId: "https://picsum.photos/300/200?random=8",
  },
];

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout />);