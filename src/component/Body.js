import RestuarantCard from "./RestuarantCard";
import { useState, useEffect } from "react";
import Shrimmer from "./shrimmer";
import { Link } from "react-router-dom";

const Body = () => {
  const [listofResturant, setlistofResturant] = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [searchText, setsearchText] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/recipes");
    const json = await data.json();

    setlistofResturant(json.recipes);
    setAllRestaurants(json.recipes);
  };

  if (listofResturant.length === 0) {
    return <Shrimmer />;
  }

  return (
    <div className="body">
      <div className="search">

        <input
          type="text"
          className="input"
          value={searchText}
          onChange={(e) => {
            setsearchText(e.target.value);
          }}
          placeholder="Search recipes..."
        />

        <button
          className="btn-id"
          onClick={() => {
            const filteredList = allRestaurants.filter((res) =>
              res.name.toLowerCase().includes(searchText.toLowerCase())
            );

            setlistofResturant(filteredList);
          }}
        >
          Search
        </button>

        <button
          className="btn-id"
          onClick={() => {
            const filteredList = allRestaurants.filter(
              (res) => res.rating > 4
            );

            setlistofResturant(filteredList);
          }}
        >
          Top Rated Restaurant
        </button>

      </div>

      <div className="res-container">
  {listofResturant.map((restaurant) => (
    <Link
      key={restaurant.id}
      to={`/restaurant/${restaurant.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <RestuarantCard resData={restaurant} />
    </Link>
  ))}
</div>
    </div>
  );
};

export default Body;