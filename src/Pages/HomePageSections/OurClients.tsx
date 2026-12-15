import { useState, useEffect } from "react";
import axios from "axios";
import { url } from "../../url";
import { Link } from "react-router-dom";
import { FaArrowTrendUp } from "react-icons/fa6";

type Client = {
  id?: number | string;
  company_name?: string;
  company_logo?: string;
};

const OurClients = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    axios
      .get<Client[]>(`${url}/api/clients/`)
      .then((res) => {
        if (!active) return;
        setClients(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        if (!active) return;
        console.error("Failed to fetch clients:", err);
        setError("Unable to load clients right now.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bg-[#160644] relative flex flex-col overflow-clip h-fit not-md:py-5 md:h-[90vh] w-screen justify-end">
      <div className="w-[70vw] h-[70vw] rounded-full bg-[#588CCA] opacity-90 absolute -right-[15vw] bottom-[10vw]"></div>
      <div className="w-[90%] mx-auto z-50 bg-white rounded-t-lg flex flex-col items-center justify-center py-3 md:py-12">
        <h2 className="text-2xl md:text-7xl text-[#160644] font-bold opacity-90">Our Clients</h2>
        <div className="text-center">
          <h4 className="text-[#0F172A]">Take a look at our clients</h4>
          <p className="text-[#F89236] font-bold ">
            We did a great job with these companies. You can be next to work with us.
          </p>
        </div>
        {loading && <p className="py-6 text-[#454F5E]">Loading clients...</p>}
        {!loading && error && <p className="py-6 text-red-600" role="status">{error}</p>}
        {!loading && !error && clients.length === 0 && (
          <p className="py-6 text-[#454F5E]">Client highlights coming soon.</p>
        )}
        {!loading && !error && clients.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-x-3 gap-y-2 w-[90%] py-3 md:py-12 mx-auto">
            {clients.map((client, index) => (
              <div
                key={client.id ?? `${client.company_name ?? "client"}-${index}`}
                className="relative shadow-md shadow-black/10 z-10 w-[100%] flex flex-col items-center justify-center group h-[20vh] bg-white rounded-md overflow-hidden"
              >
                <div className="inset-0 group-hover:bg-black/40 absolute h-[100%] w-[100%] -translate-y-[100%] group-hover:translate-y-0 duration-200 ease-in"></div>
                {client.company_logo ? (
                  <img
                    src={client.company_logo}
                    className="w-[100%] h-[100%] object-contain p-3"
                    alt={client.company_name || "Client logo"}
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm text-gray-500 px-2 text-center">
                    {client.company_name || "Client"}
                  </div>
                )}
                <p className="text-gray-100 absolute z-20 -translate-y-[500%] group-hover:translate-y-0 ease-in-out duration-200 font-bold text-shadow-2xs text-center px-2">
                  {client.company_name || "Client"}
                </p>
              </div>
            ))}
          </div>
        )}
        <div className="flex flex-col items-center gap-y-2">
          <p className="text-gray-800 font-bold">Be smart. Let us do our job.</p>
          <Link to="/contact" className="bg-[#588CCA] rounded-full flex hover:bg-[#588CCA]/80 transition flex-row items-center justify-center gap-x-2 py-2 px-4">
            <p className="text-white font-bold">Try us out</p>
            <FaArrowTrendUp size={15} color="white" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OurClients;
