import { useParams } from "react-router-dom";
import Shrimmer from "./shrimmer";
import useRestaurantMenu from "./utils/useRestaurantMenu";

const RestaurantMenu = () => {
    const { id } = useParams();

    const restaurant = useRestaurantMenu(id);

    if (restaurant === null) {
        return <Shrimmer />;
    }

    return (
        <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">

            <div className="mx-auto max-w-6xl">

                {/* Hero Section */}
                <div className="grid overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl md:grid-cols-2">

                    {/* Image */}
                    <div className="relative h-[400px] overflow-hidden">
                        <img
                            src={restaurant.image}
                            alt={restaurant.name}
                            className="h-full w-full object-cover transition duration-700 hover:scale-105"
                        />

                        <div className="absolute left-5 top-5 rounded-full bg-black/70 px-4 py-2 text-sm font-bold backdrop-blur-md">
                            ⭐ {restaurant.rating}
                        </div>
                    </div>

                    {/* Main Details */}
                    <div className="flex flex-col justify-center p-8 md:p-10">

                        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-400">
                            {restaurant.cuisine}
                        </p>

                        <h1 className="mb-6 text-4xl font-extrabold tracking-tight md:text-5xl">
                            {restaurant.name}
                        </h1>

                        <div className="grid grid-cols-2 gap-4">

                            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                                <p className="text-xs uppercase text-slate-500">
                                    Difficulty
                                </p>
                                <p className="mt-1 font-semibold text-violet-400">
                                    {restaurant.difficulty}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                                <p className="text-xs uppercase text-slate-500">
                                    Calories
                                </p>
                                <p className="mt-1 font-semibold">
                                    {restaurant.caloriesPerServing}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                                <p className="text-xs uppercase text-slate-500">
                                    Prep Time
                                </p>
                                <p className="mt-1 font-semibold">
                                    {restaurant.prepTimeMinutes} mins
                                </p>
                            </div>

                            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                                <p className="text-xs uppercase text-slate-500">
                                    Cook Time
                                </p>
                                <p className="mt-1 font-semibold">
                                    {restaurant.cookTimeMinutes} mins
                                </p>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Ingredients + Instructions */}
                <div className="mt-8 grid gap-8 md:grid-cols-2">

                    {/* Ingredients */}
                    <section className="rounded-3xl border border-slate-800 bg-slate-900 p-7">

                        <h2 className="mb-6 text-2xl font-bold">
                            🥕 Ingredients
                        </h2>

                        <ul className="space-y-3">
                            {restaurant.ingredients.map((item, index) => (
                                <li
                                    key={index}
                                    className="flex items-center gap-3 rounded-xl bg-slate-950 px-4 py-3 text-slate-300 transition hover:bg-slate-800"
                                >
                                    <span className="h-2 w-2 rounded-full bg-violet-500"></span>
                                    {item}
                                </li>
                            ))}
                        </ul>

                    </section>

                    {/* Instructions */}
                    <section className="rounded-3xl border border-slate-800 bg-slate-900 p-7">

                        <h2 className="mb-6 text-2xl font-bold">
                            👨‍🍳 Instructions
                        </h2>

                        <ol className="space-y-4">
                            {restaurant.instructions.map((step, index) => (
                                <li
                                    key={index}
                                    className="flex gap-4 rounded-xl bg-slate-950 p-4"
                                >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-bold">
                                        {index + 1}
                                    </span>

                                    <p className="leading-relaxed text-slate-300">
                                        {step}
                                    </p>
                                </li>
                            ))}
                        </ol>

                    </section>

                </div>

            </div>
        </main>
    );
};

export default RestaurantMenu;