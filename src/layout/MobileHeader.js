import Link from "next/link";
import { useState } from "react";
import { WorkInAbroad } from "./Menu";

const MobileHeader = ({ countriesList }) => {
  const [activeMenu, setActiveMenu] = useState("");
  const activeMenuSet = (value) =>
      setActiveMenu(activeMenu === value ? "" : value),
    activeLi = (value) =>
      value === activeMenu ? { display: "block" } : { display: "none" };
  return (
    <ul className="navigation clearfix d-block d-lg-none mobile-header">
      <li>
        <Link href="/">Home</Link>
      </li>
      <li className="dropdown">
        <Link href="/mbbs-in-abroad">MBBS abroad</Link>
        <ul style={activeLi("mbbs-in-abroad")}>
          <WorkInAbroad countriesList={countriesList} />
        </ul>
        <div
          className="dropdown-btn"
          onClick={() => activeMenuSet("mbbs-in-abroad")}
        >
          <span className="fas fa-chevron-down" />
        </div>
      </li>
      <li>
        <Link href="/colleges">
          <a>Colleges</a>
        </Link>
      </li>
      <li>
        <Link href="/about">
          <a>About</a>
        </Link>
      </li>
      <li>
        <Link href="/blog">
          <a>Blog</a>
        </Link>
      </li>
      <li>
        <Link href="/contact">
          <a>Contact us</a>
        </Link>
      </li>
    </ul>
  );
};
export default MobileHeader;
