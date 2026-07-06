import React, { useEffect, useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Sun, Moon, UserCircle } from "lucide-react";
import { AuthContext } from "../AuthContext";

const Navbar = () => {
  const { user, setUser, logout } = useContext(AuthContext);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") === "dark");
  const [isHidden, setIsHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isTop, setIsTop] = useState(true);

  const navigate = useNavigate();

  // Theme toggle effect
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme);
    document.documentElement.classList.toggle("light", !theme);
    localStorage.setItem("theme", theme ? "dark" : "light");
  }, [theme]);

  // Scroll-hide navbar
  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setIsHidden(currentScroll > lastScroll && currentScroll > 50);
      setLastScroll(currentScroll);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  // Transparent navbar effect on top
  useEffect(() => {
    const handleScrollTransparent = () => {
      const atTop = window.scrollY <= 50;
      setIsTop(atTop);
      if (atTop) {
        document.documentElement.classList.add("transparent-navbar", "shadow", "dark:shadow-md");
      } else {
        document.documentElement.classList.remove("transparent-navbar");
      }
    };
    window.addEventListener("scroll", handleScrollTransparent);
    return () => window.removeEventListener("scroll", handleScrollTransparent);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();

      setUser(null);

      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };


  const navLinkClass = ({ isActive }) =>
    `block py-2 px-3 justify-center rounded-sm text-sm font-medium transition-all duration-300
    ${
      isActive
        ? "border-b-2 border-red-600 text-black dark:text-white"
        : "text-gray-800 dark:text-gray-200 hover:text-red-600 hover:border-b-2 hover:border-red-600"
    }`;

  return (
    <nav
      className={`fixed w-full z-20 top-0 left-0 border-b border-gray-200 dark:border-gray-600 transition-transform duration-300 ease-in-out
        ${isHidden ? "-translate-y-full" : "translate-y-0"}
        ${isTop ? "bg-transparent border-transparent dark:border-transparent shadow-none dark:shadow-none" : "bg-white dark:bg-zinc-900  shadow-lg dark:shadow-md"}
      `}
    >
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Branding */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer"
          aria-label="Go to homepage"
        >
          <div className="text-2xl font-bold text-red-600 select-none">F1-IQ</div>
        </button>

        {/* Desktop nav links */}
        <div className="hidden md:flex md:order-1 md:space-x-8">
          <NavLink to="/" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/study" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            Study
          </NavLink>
          <NavLink to="/prediction" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            Predictions
          </NavLink>
          <NavLink to="/news" className={navLinkClass} onClick={() => setMenuOpen(false)}>
            News
          </NavLink>
        </div>

        {/* Right side controls */}
        <div className="flex md:order-2 items-center space-x-4">
          {/* Theme toggle */}
          <button
            onClick={() => setTheme(!theme)}
            aria-label="Toggle Theme"
            className="text-gray-700 dark:text-gray-200 hover:text-yellow-400 dark:hover:text-yellow-400 transition-colors"
          >
            {theme ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* User auth buttons/profile */}
          {user ? (
            <div className="flex items-center space-x-4">
              <button
                aria-label="Profile"
                className="text-gray-600 dark:text-gray-200 hover:text-red-500 dark:hover:text-red-500 flex items-center gap-1"
                onClick={() => navigate("/profile")}
              >
                <UserCircle className="w-6 h-6" /> {typeof user === "string" ? user : user.username}
              </button>
              <button
                type="button"
                aria-label="Logout"
                className="text-red-500 hover:text-white border border-red-500 hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-900 font-medium rounded-lg text-sm px-3 py-1 dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="hidden md:flex space-x-4">
              <button
                type="button"
                aria-label="Login"
                className="text-blue-500 hover:text-white border border-blue-500 hover:bg-blue-500 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-3 py-1 dark:border-blue-500 dark:text-blue-500 dark:hover:text-white dark:hover:bg-blue-500 dark:focus:ring-blue-800"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                type="button"
                aria-label="Register"
                className="text-blue-500 hover:text-white border border-blue-500 hover:bg-blue-500 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-3 py-1 dark:border-blue-500 dark:text-blue-500 dark:hover:text-white dark:hover:bg-blue-500 dark:focus:ring-blue-800"
                onClick={() => navigate("/EmailForm")}
              >
                Register
              </button>
            </div>
          )}

          {/* Mobile menu toggle button */}
          <button
            data-collapse-toggle="navbar-sticky"
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            aria-controls="navbar-sticky"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            {!menuOpen ? (
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 17 14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 1h15M1 7h15M1 13h15" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
              <div
              id="navbar-sticky"
              className={`w-full md:hidden mt-2 px-4 pb-4 flex flex-col space-y-2 rounded-lg
                ${isTop
                  ? "bg-gray-100/95 dark:bg-zinc-900/95 backdrop-blur-md shadow-md dark:shadow-lg"
                  : "bg-gray-100 dark:bg-zinc-900 shadow-lg dark:shadow-md"
                }
              `}
            >
            <NavLink to="/" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/study" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              Study
            </NavLink>
            <NavLink to="/prediction" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              Predictions
            </NavLink>
            <NavLink to="/news" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              News
            </NavLink>

            {/* Auth buttons for mobile */}
            {!user && (
              <div className="flex flex-col space-y-2 mt-2">
                <button
                  type="button"
                  aria-label="Login"
                  className="w-full text-blue-500 hover:text-white border border-blue-500 hover:bg-blue-500 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-3 py-1 dark:border-blue-500 dark:text-blue-500 dark:hover:text-white dark:hover:bg-blue-500 dark:focus:ring-blue-800"
                  onClick={() => {
                    navigate("/login");
                    setMenuOpen(false);
                  }}
                >
                  Login
                </button>
                <button
                  type="button"
                  aria-label="Register"
                  className="w-full text-blue-500 hover:text-white border border-blue-500 hover:bg-blue-500 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-3 py-1 dark:border-blue-500 dark:text-blue-500 dark:hover:text-white dark:hover:bg-blue-500 dark:focus:ring-blue-800"
                  onClick={() => {
                    navigate("/EmailForm");
                    setMenuOpen(false);
                  }}
                >
                  Register Now
                </button>
              </div>
            )}
            {user && (
              <div className="flex flex-col space-y-2 mt-2">
                <button
                  aria-label="Profile"
                  className="flex items-center gap-2 text-gray-600 dark:text-gray-200 hover:text-red-500 dark:hover:text-red-500 font-medium rounded-lg text-sm px-3 py-1"
                  onClick={() => {
                    navigate("/profile");
                    setMenuOpen(false);
                  }}
                >
                  <UserCircle className="w-6 h-6" /> {typeof user === "string" ? user : user.username}
                </button>
                <button
                  type="button"
                  aria-label="Logout"
                  className="text-red-500 hover:text-white border border-red-500 hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-900 font-medium rounded-lg text-sm px-3 py-1 dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900"
                  onClick={() => {
                    handleLogout();
                    setMenuOpen(false);
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
