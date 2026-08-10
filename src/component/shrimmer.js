const Shrimmer = () => {
    return (
        <div className="min-h-screen bg-slate-950 px-6 py-10">

            <div className="mx-auto max-w-7xl">

                {/* Search Skeleton */}
                <div className="mb-10 flex gap-4">
                    <div className="h-12 flex-1 animate-pulse rounded-xl bg-slate-800"></div>
                    <div className="h-12 w-28 animate-pulse rounded-xl bg-slate-800"></div>
                    <div className="h-12 w-36 animate-pulse rounded-xl bg-slate-800"></div>
                </div>

                {/* Cards Skeleton */}
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                    {Array(8)
                        .fill("")
                        .map((_, index) => (
                            <div
                                key={index}
                                className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900"
                            >
                                {/* Image */}
                                <div className="h-52 animate-pulse bg-slate-800"></div>

                                {/* Content */}
                                <div className="space-y-4 p-5">

                                    <div className="h-6 w-3/4 animate-pulse rounded-lg bg-slate-800"></div>

                                    <div className="h-4 w-1/2 animate-pulse rounded-lg bg-slate-800"></div>

                                    <div className="flex justify-between">
                                        <div className="h-4 w-20 animate-pulse rounded-lg bg-slate-800"></div>

                                        <div className="h-6 w-20 animate-pulse rounded-full bg-slate-800"></div>
                                    </div>

                                </div>
                            </div>
                        ))}

                </div>

            </div>

        </div>
    );
};

export default Shrimmer;