import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 fixed top-0 left-0 z-[1] shadow-sm px-10">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a>Item 1</a>
            </li>
            <li>
              <a>Parent</a>
              <ul className="p-2">
                <li>
                  <a>Submenu 1</a>
                </li>
                <li>
                  <a>Submenu 2</a>
                </li>
              </ul>
            </li>
            <li>
              <a>Item 3</a>
            </li>
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">BoiPoka</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal flex gap-2 items-center px-1">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition-all duration-300 ${
                isActive
                  ? "border-2 border-lime-400 text-lime-400"
                  : "border-2 border-transparent"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/listed-books"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition-all duration-300 ${
                isActive
                  ? "border-2 border-lime-400 text-lime-400"
                  : "border-2 border-transparent"
              }`
            }
          >
            Listed Books
          </NavLink>
          <NavLink
            to="/pages-to-read"
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition-all duration-300 ${
                isActive
                  ? "border-2 border-lime-400 text-lime-400"
                  : "border-2 border-transparent"
              }`
            }
          >
            Pages to Read
          </NavLink>
        </ul>
      </div>
      <div className="navbar-end gap-3 ">
        <a className="btn text-white bg-lime-400 ">Sign in</a>
        <a className="btn text-white bg-blue-400 ">Sign Out</a>
      </div>
    </div>
  );
};

export default Navbar;
