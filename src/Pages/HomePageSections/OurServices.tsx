import { useEffect, useState } from "react";
import { RiAedElectrodesFill } from "react-icons/ri";
import { FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import { url } from "../../url";

type Service = {
  id?: number | string;
  title?: string;
  description?: string;
  image?: string;
};

const OurServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    axios
      .get<Service[]>(`${url}/api/services/`)
      .then((res) => {
        if (!active) return;
        setServices(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        if (!active) return;
        console.error("Failed to fetch services:", err);
        setError("Unable to load services right now.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="w-full bg-[#FEF9E1] md:h-[80vh] flex flex-col gap-y-3 justify-center">
      <div className="w-[90%] mx-auto flex flex-col gap-y-3 items-center justify-center py-3">
        <h1 className="text-[#0F172A] font-bold text-xl my-7 uppercase">Our services</h1>

        {loading && <p className="text-[#454F5E]">Loading services...</p>}
        {!loading && error && <p className="text-red-600" role="status">{error}</p>}
        {!loading && !error && services.length === 0 && (
          <p className="text-[#454F5E]">No services available yet.</p>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 w-full gap-3 items-start justify-center mx-auto">
            {services.slice(0, 4).map((service, index) => (
              <div
                key={service.id ?? `${service.title ?? "service"}-${index}`}
                className="flex flex-col items-center justify-center bg-white py-5 shadow shadow-black z-0 px-3 rounded-2xl gap-y-7 transition-transform duration-300 transform hover:scale-105 hover:skew-x-2"
              >
                <div className="p-2 border rounded-full">
                  <RiAedElectrodesFill aria-hidden="true" />
                </div>
                <h2 className="text-[#0F172A] text-lg font-bold text-center">
                  {service.title || "Service"}
                </h2>
                <p className="text-center text-[#454F5E]">{service.description || "Details coming soon."}</p>
              </div>
            ))}
          </div>
        )}

        <div className="border-2 border-[#0F172A] rounded-full py-3 md:my-10 px-5 flex flex-row items-center gap-x-5 hover:border-[#fd9800] hover:text-white hover:font-bold hover:bg-[#fd9800] hover:cursor-pointer ease-in-out duration-300">
          <Link to="/services">Explore Our Services</Link>
          <FaChevronRight aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

export default OurServices;
