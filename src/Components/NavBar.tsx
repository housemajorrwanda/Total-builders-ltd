import { useState, useEffect } from "react";
import { CiMenuFries } from "react-icons/ci";
import { IoCloseSharp } from "react-icons/io5";
import { Link, useLocation } from "react-router-dom";

const NavBar = () => {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  function handleMenuNav() {
    setMenu((prev) => !prev);
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
  }, [location.pathname]);

  const linkClasses = (path: string) =>
    `block p-4 transition-colors duration-200 hover:text-[rgb(253,152,0)] ${
      location.pathname === path ? "text-[rgb(253,152,0)] font-semibold" : ""
    }`;

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-white shadow-md text-black" : "bg-transparent text-white"
      }`}
    >
      <div className="font-bold flex flex-row justify-between items-center w-[80%] mx-auto py-3">
        <Link to="/" className="flex flex-col items-center" aria-label="Total Builders home">
          <img src="/logo.png" alt="Total Builders Ltd" className="w-[7rem] md:w-[14rem]" />
          <p className="flex-end text-sm">Deliver Regardless</p>
        </Link>
        <nav aria-label="Primary navigation">
          <ul className="hidden md:flex flex-row">
            <li><Link to="/" className={linkClasses("/")}>Home</Link></li>
            <li><Link to="/about" className={linkClasses("/about")}>About</Link></li>
            <li><Link to="/services" className={linkClasses("/services")}>Services</Link></li>
            <li><Link to="/projects" className={linkClasses("/projects")}>Projects</Link></li>
            <li><Link to="/contact" className={linkClasses("/contact")}>Contact</Link></li>
          </ul>
        </nav>
        <Link
          to="/free-quote"
          className="bg-[rgb(253,152,0)] text-white font-bold p-3 rounded-full hidden md:block hover:brightness-110"
        >
          Get A Free Quote
        </Link>
        <button
          type="button"
          className="md:hidden p-2"
          onClick={handleMenuNav}
          aria-label={menu ? "Close menu" : "Open menu"}
          aria-expanded={menu}
          aria-controls="mobile-nav"
        >
          {menu ? <IoCloseSharp size={24} aria-hidden="true" /> : <CiMenuFries size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-nav"
        className={`md:hidden flex flex-col h-auto fixed top-16 left-0 w-full text-black transition-all duration-300 ${
          menu ? "translate-x-0 bg-white shadow-md opacity-100" : "-translate-x-full opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-y-1 py-2">
          <li><Link to="/" onClick={() => setMenu(false)} className={linkClasses("/")}>Home</Link></li>
          <li><Link to="/about" onClick={() => setMenu(false)} className={linkClasses("/about")}>About</Link></li>
          <li><Link to="/services" onClick={() => setMenu(false)} className={linkClasses("/services")}>Services</Link></li>
          <li><Link to="/projects" onClick={() => setMenu(false)} className={linkClasses("/projects")}>Projects</Link></li>
          <li><Link to="/contact" onClick={() => setMenu(false)} className={linkClasses("/contact")}>Contact</Link></li>
          <li><Link to="/free-quote" onClick={() => setMenu(false)} className={linkClasses("/free-quote")}>Get a Free Quote</Link></li>
        </ul>
      </div>
    </div>
  );
};

export default NavBar;
