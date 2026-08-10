const Contact = () => {
    return (
        <div className="min-h-screen bg-slate-950 px-6 py-16 text-white">

            <div className="mx-auto max-w-4xl">

                {/* Header */}
                <div className="mb-10 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                        Get in touch
                    </p>

                    <h1 className="text-5xl font-extrabold tracking-tight">
                        Contact
                        <span className="text-violet-500"> Us</span>
                    </h1>

                    <p className="mx-auto mt-4 max-w-xl text-slate-400">
                        Have a question, suggestion, or just want to say hello?
                        We'd love to hear from you.
                    </p>
                </div>

                {/* Contact Card */}
                <div className="grid overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl md:grid-cols-2">

                    {/* Left */}
                    <div className="bg-gradient-to-br from-violet-600 to-fuchsia-600 p-8 md:p-10">

                        <h2 className="text-3xl font-bold">
                            Hello 👋
                        </h2>

                        <p className="mt-4 leading-7 text-violet-100">
                            Welcome to RecipeHub. Feel free to reach out
                            whenever you need help or have feedback about
                            the website.
                        </p>

                        <div className="mt-8 space-y-5">

                            <div className="flex items-center gap-4">
                                <span className="text-2xl">📧</span>
                                <div>
                                    <p className="text-sm text-violet-200">
                                        Email
                                    </p>
                                    <p className="font-semibold">
                                        hello@recipehub.com
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className="text-2xl">📍</span>
                                <div>
                                    <p className="text-sm text-violet-200">
                                        Location
                                    </p>
                                    <p className="font-semibold">
                                        India
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Right */}
                    <div className="p-8 md:p-10">

                        <div className="space-y-5">

                            <input
                                type="text"
                                placeholder="Your name"
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-5 py-3 text-white outline-none placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                            />

                            <input
                                type="email"
                                placeholder="Your email"
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-5 py-3 text-white outline-none placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                            />

                            <textarea
                                rows="5"
                                placeholder="Write your message..."
                                className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-5 py-3 text-white outline-none placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
                            />

                            <button
                                className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-1 hover:shadow-violet-500/40"
                            >
                                Send Message 🚀
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default Contact;