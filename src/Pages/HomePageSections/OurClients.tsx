import { useState, useEffect } from "react";
import axios from "axios";
import { url } from "../../url";
import { Link } from "react-router-dom";
import { FaArrowTrendUp, FaHandshake } from "react-icons/fa6";
import { resolveMediaUrl } from "../../utils/mediaUrl";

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
    <section className="w-full bg-[#160644] py-16 md:py-24 relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#588CCA]/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#fd9800]/15 blur-3xl" />

      <div className="relative z-10 w-[90%] max-w-7xl mx-auto bg-white rounded-3xl shadow-2xl px-6 py-12 md:px-12 md:py-16 flex flex-col items-center gap-y-10">
        <div className="flex flex-col items-center gap-y-3 text-center">
          <div className="flex items-center gap-x-2 text-[#fd9800]">
            <FaHandshake aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">Our Clients</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-[#0F172A]">
            Trusted by Industry Leaders
          </h2>
          <p className="max-w-2xl text-sm md:text-base text-[#454F5E] leading-relaxed">
            Take a look at the organizations we have had the privilege to work with. We did a great
            job with these companies — you can be next.
          </p>
        </div>

        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
            {[0, 1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-36 rounded-2xl bg-[#FEF9E1]/60 border border-[#0F172A]/10 animate-pulse"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="text-red-600 text-center" role="status">
            {error}
          </p>
        )}

        {!loading && !error && clients.length === 0 && (
          <p className="text-[#454F5E] text-center">Client highlights coming soon.</p>
        )}

        {!loading && !error && clients.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 w-full items-stretch">
            {clients.map((client, index) => {
              const logo = resolveMediaUrl(client.company_logo);
              const name = client.company_name || "Client";
              return (
                <div
                  key={client.id ?? `${name}-${index}`}
                  className="group h-36 flex flex-col items-center justify-center gap-y-3 rounded-2xl border border-[#0F172A]/10 bg-[#FEF9E1]/40 p-4 text-center hover:border-[#fd9800]/60 hover:bg-[#FEF9E1] hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                >
                  {logo ? (
                    <img
                      src={logo}
                      alt={`${name} logo`}
                      loading="lazy"
                      className="max-h-16 max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F172A] text-sm font-bold text-white">
                      {name.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <p className="text-xs font-semibold text-[#0F172A] leading-snug line-clamp-2">
                    {name}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-col items-center gap-y-3 text-center">
          <p className="text-sm font-semibold text-[#0F172A]">Be smart. Let us do our job.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-x-2 rounded-full bg-[#588CCA] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0F172A] transition-colors duration-300"
          >
            Try us out
            <FaArrowTrendUp size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OurClients;
