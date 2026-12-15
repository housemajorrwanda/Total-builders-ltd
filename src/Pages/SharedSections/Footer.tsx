import { FaPhoneAlt } from "react-icons/fa";
import { TbBrandWhatsappFilled } from "react-icons/tb";
import { MdMarkEmailRead } from "react-icons/md";
import CompanyLogo from "../../assets/housemajelogo.svg";
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const year = new Date().getFullYear();

  const linkClasses = (path: string) =>
    `p-2 md:p-0 transition-colors duration-200 hover:text-[rgb(253,152,0)] ${
      location.pathname === path ? "text-[rgb(253,152,0)] font-semibold" : ""
    }`;

  return (
    <footer className="flex flex-col divide-y text-[#0F172A] not-md:text-center divide-[#0f172a]/30 w-screen bg-[#FEF9E1] py-6 md:pt-12 md:pb-6">
      <div className="w-[90%] mx-auto not-md:flex not-md:flex-col md:grid not-md:items-center not-md:justify-center md:grid-cols-4 gap-x-6 gap-y-6 py-2">
        {/* Brand */}
        <div className="flex flex-col not-md:items-center not-md:justify-center gap-y-2 md:gap-y-4">
          <img
            src="/logo.png"
            className="w-[40vw] md:w-[12vw]"
            alt="Total Builders Ltd"
          />
          <p className="text-[#0F172A] md:text-xl not-md:text-sm">
            Get professional construction and architectural services for a better tomorrow.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-y-2 md:gap-y-3">
          <h3 className="text-[#0F172A] font-bold text-lg md:text-xl">Quick Links</h3>
          <ul className="flex flex-row flex-wrap md:flex-col not-md:justify-center gap-x-2 md:gap-y-2">
            <li className="not-md:text-sm"><Link to="/" className={linkClasses("/")}>Home</Link></li>
            <li className="not-md:text-sm"><Link to="/about" className={linkClasses("/about")}>About</Link></li>
            <li className="not-md:text-sm"><Link to="/services" className={linkClasses("/services")}>Services</Link></li>
            <li className="not-md:text-sm"><Link to="/projects" className={linkClasses("/projects")}>Projects</Link></li>
            <li className="not-md:text-sm"><Link to="/contact" className={linkClasses("/contact")}>Contact</Link></li>
          </ul>
        </div>

        <div className="hidden md:flex flex-col gap-y-2 md:gap-y-3">
          <h3 className="text-[#0F172A] font-bold text-lg md:text-xl">Services</h3>
          <ul className="list-disc pl-5 space-y-1 text-[#0F172A]">
            <li>Electrical infrastructure design and consultation</li>
            <li>Civil engineering studies and supervision</li>
            <li>Water supply and treatment systems</li>
            <li>Environmental management and sustainability</li>
          </ul>
        </div>

        <div className="flex flex-col gap-y-2 md:gap-y-3">
          <h3 className="text-[#0F172A] font-bold text-lg md:text-xl">Address</h3>
          <p className="text-[#0F172A] md:text-xl not-md:text-sm">Nduba, Gasabo, Kigali City, Rwanda</p>

          <div className="mt-4 flex flex-col gap-y-3">
            <a
              href="https://wa.me/250783115599?text=Hello%20Total%20Builders"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-row items-center gap-x-2"
              aria-label="Chat on WhatsApp"
            >
              <div className="py-3 px-2 border-2 border-[#0f172a] rounded-lg flex flex-col items-center gap-1">
                <FaPhoneAlt className="text-[#0F172A] text-sm md:text-base" aria-hidden="true" />
                <TbBrandWhatsappFilled className="text-[#075E54] text-base md:text-lg" aria-hidden="true" />
              </div>
              <p className="text-[#0F172A] md:text-xl not-md:text-sm">+250 783 115 599</p>
            </a>
            <a className="flex flex-row gap-x-2 items-center" href="mailto:totalbuilderslimited@gmail.com">
              <div className="py-3 px-2 border-2 border-[#0f172a] rounded-lg">
                <MdMarkEmailRead className="text-[#0F172A] text-base md:text-lg" aria-hidden="true" />
              </div>
              <p className="text-[#0F172A] md:text-xl not-md:text-sm break-all">totalbuilderslimited@gmail.com</p>
            </a>
          </div>
        </div>
      </div>
      <div className="w-[90%] mx-auto flex flex-col items-center pt-4 pb-2 gap-y-2">
        <p className="text-[#0F172A]/50 not-md:font-bold not-md:text-sm text-sm text-center">
          Copyright &copy; {year} Total Builders Ltd. All rights reserved.
        </p>
        <div className="text-xs text-gray-500 gap-x-1 flex flex-row items-center">
          <p>Powered by</p>
          <img src={CompanyLogo} alt="House Major" className="h-14 w-auto" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
