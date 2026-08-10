import { useState } from "react";
import { CDN_LINK } from "./utils/Links";
import { Link } from "react-router-dom";

const Header = () => {
  const [buttonReact, setButtonReact] = useState("Login");

  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          src={CDN_LINK}
          alt="Logo"
        />
      </div>

      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li><Link to="/Contact">Contact</Link></li>
          <li>Cart</li>

          <button
            className="button-login"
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
        </ul>
      </div>
    </div>
  );
};

export default Header;