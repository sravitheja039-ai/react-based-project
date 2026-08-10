import { useState } from "react";
import { CDN_LINK } from "./utils/Links";
import { Link } from "react-router-dom";
import useOnlineStatus from "./utils/useOnlineStatus";

const Header = () => {
  const [buttonReact, setButtonReact] = useState("Login");
  const online=useOnlineStatus()


return (
  <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 px-6 py-4 shadow-2xl backdrop-blur-xl">
    <div className="mx-auto flex max-w-7xl items-center justify-between">

      {/* Logo */}
      <Link
        to="/"
        className="group flex items-center gap-3"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xl font-black text-white shadow-lg shadow-violet-500/30 transition duration-300 group-hover:scale-110">
          R
        </div>

        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-white">
            Recipe<span className="text-violet-400">Hub</span>
          </h1>
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-slate-500">
            Discover • Cook • Enjoy
          </p>
        </div>
      </Link>

      {/* Navigation */}
      <nav>
        <ul className="flex items-center gap-2">

          {/* Online Status */}
          <li className="mr-4 hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 md:flex">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                online
                  ? "bg-emerald-400 shadow-[0_0_10px_#34d399]"
                  : "bg-red-400 shadow-[0_0_10px_#f87171]"
              }`}
            ></span>

            <span>
              {online ? "Online" : "Offline"}
            </span>
          </li>

          {/* Home */}
          <li>
            <Link
              to="/"
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-300 transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
              Home
            </Link>
          </li>

          {/* About */}
          <li>
            <Link
              to="/about"
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-300 transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
              About Us
            </Link>
          </li>

          {/* Contact */}
          <li>
            <Link
              to="/Contact"
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-300 transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
              Contact
            </Link>
          </li>

          {/* Cart */}
          <li>
            <Link
              to="/cart"
              className="group relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-300 transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
              <span className="text-lg transition-transform group-hover:scale-110">
                🛒
              </span>
              Cart

              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-violet-500 text-[10px] font-bold text-white shadow-lg shadow-violet-500/40">
                0
              </span>
            </Link>
          </li>

          {/* Login / Logout */}
          <li>
            <button
              className="ml-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-violet-500 hover:to-fuchsia-500 hover:shadow-violet-500/40 active:translate-y-0"
              onClick={() => {
                if (buttonReact === "Login") {
                  setButtonReact("Logout");
                } else {
                  setButtonReact("Login");
                }
              }}
            >
              {buttonReact}
            </button>
          </li>

        </ul>
      </nav>
    </div>
  </header>
);
}

export default Header