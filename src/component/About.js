import User from "./User";

const About = () => {
    return (
        <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">
            <div className="mx-auto max-w-5xl">

                {/* Hero */}
                <div className="mb-12 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                        Welcome to
                    </p>

                    <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl">
                        Recipe
                        <span className="text-violet-500">Hub</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
                        Discover delicious recipes, explore new cuisines,
                        and find your next favorite meal.
                    </p>
                </div>

                {/* About Card */}
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl md:p-12">

                    <div className="grid gap-10 md:grid-cols-2 md:items-center">

                        <div>
                            <span className="rounded-full bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-400">
                                🍴 About Us
                            </span>

                            <h2 className="mt-5 text-3xl font-bold">
                                Your personal recipe destination
                            </h2>

                            <p className="mt-5 leading-7 text-slate-400">
                                This is my restaurant website where you can
                                discover different recipes, check their
                                ingredients, preparation time, cooking time,
                                difficulty, and detailed instructions.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-3">
                                <span className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-slate-300">
                                    🍕 Recipes
                                </span>

                                <span className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-slate-300">
                                    ⭐ Ratings
                                </span>

                                <span className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-slate-300">
                                    👨‍🍳 Instructions
                                </span>
                            </div>
                        </div>

                        {/* Decorative Section */}
                        <div className="flex justify-center">
                            <div className="flex h-64 w-64 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 shadow-2xl shadow-violet-500/30">
                                <div className="flex h-52 w-52 items-center justify-center rounded-full bg-slate-950 text-7xl">
                                    🍽️
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* User */}
                <div className="mt-10 rounded-3xl border border-slate-800 bg-slate-900 p-8">
                    <User />
                </div>

            </div>
        </div>
    );
};

export default About;