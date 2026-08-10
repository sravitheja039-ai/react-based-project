const RestuarantCard = ({ resData }) => {
    return (
        <div className="h-full overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/10">

            {/* Image */}
            <div className="relative h-52 overflow-hidden">
                <img
                    src={resData.image}
                    alt={resData.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-110"
                />

                {/* Rating */}
                <div className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-sm font-bold text-white backdrop-blur-md">
                    ⭐ {resData.rating}
                </div>
            </div>

            {/* Content */}
            <div className="p-5">

                <h3 className="mb-2 truncate text-xl font-bold text-white">
                    {resData.name}
                </h3>

                <p className="mb-4 text-sm text-violet-400">
                    {resData.cuisine}
                </p>

                <div className="flex items-center justify-between border-t border-slate-800 pt-4">

                    <span className="text-sm text-slate-400">
                        ⏱️ {resData.prepTimeMinutes} mins
                    </span>

                    <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-400">
                        {resData.difficulty}
                    </span>

                </div>

            </div>

        </div>
    );
};

export default RestuarantCard;