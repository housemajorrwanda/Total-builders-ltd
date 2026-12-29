import { FaChevronRight, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { TbBrandWhatsappFilled } from "react-icons/tb";
import CompanyLogo from "../../assets/housemajelogo.svg";
import { Link, useLocation } from "react-router-dom";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
  { label: "Free Quote", path: "/free-quote" },
];

const serviceLinks = [
  "Electrical infrastructure design and consultation",
  "Civil engineering studies and supervision",
  "Water supply and treatment systems",
  "Environmental management and sustainability",
];

const Footer = () => {
  const location = useLocation();
  const year = new Date().getFullYear();

  const linkClasses = (path: string) =>
    `inline-flex items-center gap-x-2 text-sm transition-colors duration-200 hover:text-[#fd9800] ${
      location.pathname === path ? "text-[#fd9800] font-semibold" : "text-slate-300"
    }`;

  return (
    <footer className="w-full bg-[#0F172A] text-slate-300">
      <div className="h-1 w-full bg-gradient-to-r from-[#fd9800] via-[#FEF9E1] to-[#588CCA]" />

      <div className="w-[90%] max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-14 md:py-16">
        {/* Brand */}
        <div className="lg:col-span-4 flex flex-col gap-y-5">
          <Link to="/" className="w-fit rounded-2xl bg-white p-3 shadow-sm" aria-label="Total Builders home">
            <img src="/logo.png" alt="Total Builders Ltd" className="w-40 md:w-48 h-auto" />
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#fd9800]">
            Deliver Regardless
          </p>
          <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
            Founded in 2018, Total Builders Ltd. delivers reliable, sustainable construction and
            engineering solutions across Rwanda and beyond.
          </p>
          <Link
            to="/free-quote"
            className="w-fit inline-flex items-center gap-x-2 rounded-full bg-[#fd9800] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#e88600] transition-colors duration-300"
          >
            Request a Free Quote
            <FaChevronRight size={12} aria-hidden="true" />
          </Link>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white mb-5">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-y-3">
            {quickLinks.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className={linkClasses(item.path)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white mb-5">
            Our Expertise
          </h3>
          <ul className="flex flex-col gap-y-3">
            {serviceLinks.map((service) => (
              <li key={service}>
                <Link to="/services" className="group flex items-start gap-x-2.5 text-sm text-slate-300 hover:text-[#fd9800] transition-colors duration-200">
                  <FaChevronRight
                    size={10}
                    className="mt-1 shrink-0 text-[#fd9800] transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>{service}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white mb-5">
            Get in Touch
          </h3>
          <ul className="flex flex-col gap-y-4">
            <li className="flex items-start gap-x-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#fd9800]">
                <FaMapMarkerAlt size={15} aria-hidden="true" />
              </span>
              <span className="text-sm leading-relaxed text-slate-300">
                Nduba, Gasabo, Kigali City, Rwanda
              </span>
            </li>
            <li>
              <a
                href="https://wa.me/250783115599?text=Hello%20Total%20Builders"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-x-3"
                aria-label="Chat with Total Builders on WhatsApp"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#fd9800] transition-colors duration-200 group-hover:bg-[#fd9800] group-hover:text-white">
                  <FaPhoneAlt size={14} aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm text-slate-300 group-hover:text-[#fd9800] transition-colors">
                    +250 783 115 599
                  </span>
                  <span className="inline-flex items-center gap-x-1 text-xs text-slate-400">
                    <TbBrandWhatsappFilled size={13} aria-hidden="true" />
                    WhatsApp us
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href="mailto:totalbuilderslimited@gmail.com"
                className="group flex items-center gap-x-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#fd9800] transition-colors duration-200 group-hover:bg-[#fd9800] group-hover:text-white">
                  <FaEnvelope size={15} aria-hidden="true" />
                </span>
                <span className="text-sm text-slate-300 break-all group-hover:text-[#fd9800] transition-colors">
                  totalbuilderslimited@gmail.com
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="w-[90%] max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-y-4 py-6 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            Copyright &copy; {year} Total Builders Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-x-2">
            <span>Powered by</span>
            <img
              src={CompanyLogo}
              alt="House Major"
              className="h-8 w-8 rounded-md bg-white p-0.5 object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
