import { useEffect, useRef, useState } from "react";
import { CiMenuFries } from "react-icons/ci";
import { IoCloseSharp } from "react-icons/io5";
import { FaArrowRight, FaChevronRight, FaPhoneAlt } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const navigation = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

const NavBar = () => {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menu) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menu]);

  const desktopLinkClasses = (path: string) =>
    `relative px-4 py-3 text-sm font-semibold transition-colors duration-200 hover:text-[#fd9800] ${
      location.pathname === path ? "text-[#fd9800]" : ""
    }`;

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white text-[#0F172A] shadow-md"
            : "bg-gradient-to-b from-[#0F172A]/80 via-[#0F172A]/35 to-transparent text-white"
        }`}
      >
        <div className="mx-auto flex w-[90%] max-w-7xl items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-3" aria-label="Total Builders home">
            <span className="rounded-xl bg-white px-3 py-2 shadow-sm">
              <img
                src="/logo.png"
                alt="Total Builders Ltd"
                className="h-auto w-32 sm:w-40 lg:w-44"
              />
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] xl:block">
              Deliver Regardless
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center">
              {navigation.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className={desktopLinkClasses(item.path)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            to="/free-quote"
            className="hidden items-center gap-x-2 rounded-full bg-[#fd9800] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e88600] lg:inline-flex"
          >
            Get a Free Quote
            <FaArrowRight size={12} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors lg:hidden ${
              scrolled
                ? "bg-[#FEF9E1] text-[#0F172A] hover:bg-[#fd9800] hover:text-white"
                : "border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-[#0F172A]"
            }`}
            onClick={() => setMenu(true)}
            aria-label="Open navigation menu"
            aria-expanded={menu}
            aria-controls="mobile-navigation"
          >
            <CiMenuFries size={25} aria-hidden="true" />
          </button>
        </div>
      </header>

      {menu && (
        <button
          type="button"
          className="fixed inset-0 z-[55] bg-[#0F172A]/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMenu(false)}
          aria-label="Close navigation menu"
        />
      )}

      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menu}
        className={`fixed right-0 top-0 z-[60] flex h-[100dvh] w-[88%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          menu ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#0F172A]/10 px-5 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fd9800]">
              Total Builders
            </p>
            <p className="mt-1 text-lg font-bold text-[#0F172A]">Menu</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setMenu(false)}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF9E1] text-[#0F172A] transition-colors hover:bg-[#fd9800] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fd9800]"
            aria-label="Close navigation menu"
          >
            <IoCloseSharp size={24} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile primary navigation" className="flex-1 overflow-y-auto px-4 py-6">
          <ul className="flex flex-col gap-y-2">
            {navigation.map((item) => {
              const active = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setMenu(false)}
                    className={`flex min-h-12 items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                      active
                        ? "bg-[#FEF9E1] text-[#fd9800]"
                        : "text-[#0F172A] hover:bg-[#FEF9E1]/70 hover:text-[#fd9800]"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                    <FaChevronRight size={13} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            to="/free-quote"
            onClick={() => setMenu(false)}
            className="mt-6 flex min-h-12 items-center justify-center gap-x-2 rounded-full bg-[#fd9800] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#e88600]"
          >
            Get a Free Quote
            <FaArrowRight size={12} aria-hidden="true" />
          </Link>
        </nav>

        <div className="m-4 rounded-2xl bg-[#0F172A] p-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fd9800]">
            Let&apos;s build together
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Talk to our team about your next construction or engineering project.
          </p>
          <a
            href="https://wa.me/250783115599?text=Hello%20Total%20Builders"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-x-2 text-sm font-semibold text-white hover:text-[#fd9800]"
          >
            <FaPhoneAlt size={13} aria-hidden="true" />
            +250 783 115 599
          </a>
        </div>
      </aside>
    </>
  );
};

export default NavBar;
