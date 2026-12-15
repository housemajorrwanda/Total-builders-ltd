import { useState, useEffect } from "react";
import axios from "axios";
import { url } from "../../url";
import { BsBuildingsFill } from "react-icons/bs";

type Service = {
  id?: number | string;
  title?: string;
  description?: string;
  image?: string;
};

const AllServices = () => {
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
    <div className="bg-[#FEF9E1] text-[#0F1721] py-5 md:py-20 flex flex-col">
      <div className="w-[90%] md:w-[80%] mx-auto flex flex-col items-center ">
        <div className="flex flex-row items-center gap-x-2">
          <BsBuildingsFill aria-hidden="true" />
          <p>ALL SERVICES</p>
        </div>
        <h2 className="text-2xl md:text-5xl text-center">Our Full Range of Services</h2>
        <p className="text-center py-3 text-[#454F5E] max-w-3xl">
          Explore our comprehensive range of construction and landscaping services designed to enhance the
          beauty and functionality of your spaces.
        </p>
        {loading && <p className="text-[#454F5E]">Loading services...</p>}
        {!loading && error && <p className="text-red-600" role="status">{error}</p>}
        {!loading && !error && services.length === 0 && (
          <p className="text-[#454F5E]">No services available yet.</p>
        )}
        {!loading && !error && services.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-14 gap-y-10 md:gap-y-14 md:py-16 w-full">
            {services.map((service, index) => (
              <article key={service.id ?? `${service.title ?? "service"}-${index}`} className="flex flex-col md:w-full">
                {service.image ? (
                  <img
                    src={service.image}
                    className="rounded-xl md:h-[40vh] w-[90%] z-10 mx-auto object-cover bg-[#d9d2b8]"
                    alt={service.title || "Service image"}
                    loading="lazy"
                  />
                ) : (
                  <div className="rounded-xl md:h-[40vh] h-56 w-[90%] z-10 mx-auto bg-[#d9d2b8] flex items-center justify-center text-[#454F5E]">
                    Image coming soon
                  </div>
                )}
                <div className="bg-white w-[100%] gap-y-3 flex flex-col justify-end py-7 px-5 -mt-10 md:-mt-16 rounded-2xl min-h-[220px] shadow-sm">
                  <div className="flex flex-col gap-y-2 ">
                    <BsBuildingsFill size={32} aria-hidden="true" />
                    <h3 className="text-lg font-semibold text-[#0F172A]">{service.title || "Service"}</h3>
                    <p className="text-[#454F5E]">{service.description || "Details coming soon."}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllServices;
