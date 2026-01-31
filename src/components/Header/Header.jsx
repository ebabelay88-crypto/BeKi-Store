import React from "react";
import Logo from "./Logo";
import NavMenu from "./NavMenu";
import HeaderIcons from "./HeaderIcons";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <Logo />
        <NavMenu />
        <HeaderIcons />
      </div>
    </header>
  );
};

export default Header;
