import React from "react";

const Footer: React.FC = () => (
  <footer className="footer new-footer">
    <div className="footer-content">
      <span>© {new Date().getFullYear()} NutriLens. All rights reserved.</span>
      <span className="footer-disclaimer">
        Not medical advice. For informational purposes only.
      </span>
    </div>
  </footer>
);

export default Footer;
