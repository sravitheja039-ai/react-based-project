import { useEffect, useState } from "react";

const useRestaurantMenu = (id) => {
    const [restaurant, setRestaurant] = useState(null);

    useEffect(() => {
        fetchData();
    }, [id]);

    const fetchData = async () => {
        const data = await fetch(`https://dummyjson.com/recipes/${id}`);
        const json = await data.json();
        setRestaurant(json);
    };

    return restaurant;
};

export default useRestaurantMenu;