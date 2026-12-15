import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail, MdLocationPin } from "react-icons/md";

const Information = () => {
  return (
    <div className="flex flex-col bg-[#FEF9E1] py-7 md:py-12 w-screen">
      <div className="w-[90%] md:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="flex flex-col bg-white rounded-xl py-7 px-7 gap-y-3">
          <div className="rounded-full w-12 h-12 md:w-14 md:h-14 bg-[#454F5E] flex items-center justify-center">
            <FaPhoneAlt color="#FEF9E1" size={20} aria-hidden="true" />
          </div>
          <h2 className="text-xl md:text-2xl text-[#0F172A]">Make a Call</h2>
          <p className="text-[#454F5E]">
            Phone / WhatsApp:{" "}
            <a className="underline decoration-[#FD9800]/60 hover:text-[#0F172A]" href="tel:+250783115599">
              +250 783 115 599
            </a>
          </p>
        </div>

        <div className="flex flex-col bg-white rounded-xl py-7 px-7 gap-y-3">
          <div className="rounded-full w-12 h-12 md:w-14 md:h-14 bg-[#454F5E] flex items-center justify-center">
            <MdEmail color="#FEF9E1" size={22} aria-hidden="true" />
          </div>
          <h2 className="text-xl md:text-2xl text-[#0F172A]">Send Email</h2>
          <p className="text-[#454F5E] break-all">
            <a className="underline decoration-[#FD9800]/60 hover:text-[#0F172A]" href="mailto:totalbuilderslimited@gmail.com">
              totalbuilderslimited@gmail.com
            </a>
          </p>
        </div>

        <div className="flex flex-col bg-white rounded-xl py-7 px-7 gap-y-3">
          <div className="rounded-full w-12 h-12 md:w-14 md:h-14 bg-[#454F5E] flex items-center justify-center">
            <MdLocationPin color="#FEF9E1" size={24} aria-hidden="true" />
          </div>
          <h2 className="text-xl md:text-2xl text-[#0F172A]">Visit an Office</h2>
          <p className="text-[#454F5E]">Nduba, Gasabo, Kigali City, Rwanda</p>
        </div>
      </div>
    </div>
  );
};

export default Information;
