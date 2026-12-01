import { NavLink } from "react-router-dom";

import "./index.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-links">
        <NavLink className={"link"} to={"/"}>
          Prem PS
        </NavLink>
        <NavLink className={"link"} to={"/llot"}>
          LLOT
        </NavLink>
        <NavLink className={"link"} to={"/about"}>
          About
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
