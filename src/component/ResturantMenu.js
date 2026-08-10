import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Shrimmer from "./shrimmer";
import { Link } from "react-router-dom";

const RestaurantMenu = () => {
  const { id } = useParams();

  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(`https://dummyjson.com/recipes/${id}`);
    const json = await data.json();
    setRestaurant(json);
  };

  {
    
  }

  return (restaurant === null)?(<Shrimmer />): (
    <div className="menu">
      <h1>{restaurant.name}</h1>

      <img
        src={restaurant.image}
        alt={restaurant.name}
        width="300"
      />

      <h2>⭐ Rating: {restaurant.rating}</h2>

      <h2>Cuisine: {restaurant.cuisine}</h2>

      <h2>Difficulty: {restaurant.difficulty}</h2>

      <h2>Preparation Time: {restaurant.prepTimeMinutes} mins</h2>

      <h2>Cooking Time: {restaurant.cookTimeMinutes} mins</h2>

      <h2>Calories: {restaurant.caloriesPerServing}</h2>

      <h2>Ingredients</h2>
      <ul>
        {restaurant.ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h2>Instructions</h2>
      <ol>
        {restaurant.instructions.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </div>
  );
};

export default RestaurantMenu;