import RestuarantCard from "./RestuarantCard";
import { useState, useEffect } from "react";
import Shrimmer from "./shrimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "./utils/useOnlineStatus";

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

  const online=useOnlineStatus();
  if(online===false){
    return <h1>youre offline;plz check your internet</h1>
  }

  if (listofResturant.length === 0) {
    return <Shrimmer />;
  }

return (
    <div className="min-h-screen bg-slate-950 px-6 py-8">

        <div className="mx-auto mb-10 flex max-w-6xl gap-4">

            <input
                type="text"
                value={searchText}
                onChange={(e) => {
                    setsearchText(e.target.value);
                }}
                placeholder="Search recipes..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-white outline-none placeholder:text-slate-500 focus:border-violet-500"
            />

            <button
                className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-500"
                onClick={() => {
                    const filteredList = allRestaurants.filter((res) =>
                        res.name
                            .toLowerCase()
                            .includes(searchText.toLowerCase())
                    );

                    setlistofResturant(filteredList);
                }}
            >
                Search
            </button>

            <button
                className="rounded-xl bg-slate-800 px-6 py-3 font-semibold text-white hover:bg-slate-700"
                onClick={() => {
                    const filteredList = allRestaurants.filter(
                        (res) => res.rating > 4
                    );

                    setlistofResturant(filteredList);
                }}
            >
                ⭐ Top Rated
            </button>

        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {listofResturant.map((restaurant) => (
                <Link
                    key={restaurant.id}
                    to={`/restaurant/${restaurant.id}`}
                    className="group"
                >
                    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition duration-300 hover:-translate-y-2 hover:border-violet-500">

                        <RestuarantCard resData={restaurant} />

                    </div>
                </Link>
            ))}

        </div>

    </div>
);
}

export default Body;