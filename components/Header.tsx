import React from "react";
import Link from "next/link";

const Header: React.FC = () => (
  <header className="header new-header">
    <div className="header-content">
      <span className="app-logo no-bg">NutriLens</span>
      <nav className="header-menu">
        <Link href="/" className="header-menu-link">
          Flow 1
        </Link>
        <Link href="/flow2" className="header-menu-link">
          Flow 2
        </Link>
      </nav>
    </div>
  </header>
);

export default Header;
