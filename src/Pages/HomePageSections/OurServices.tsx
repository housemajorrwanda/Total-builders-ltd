import { useEffect, useState } from "react";
import { BsBuildingsFill } from "react-icons/bs";
import { FaBuilding, FaChevronRight, FaDraftingCompass, FaHardHat, FaTools } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import { url } from "../../url";
import { stripHtml } from "../../utils/sanitizeHtml";
import { resolveMediaUrl } from "../../utils/mediaUrl";

type Service = {
  id?: number | string;
  title?: string;
  description?: string;
  image?: string;
};

const serviceIcons = [FaBuilding, FaHardHat, FaDraftingCompass, FaTools];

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
    <section className="w-full bg-[#FEF9E1] py-16 md:py-24">
      <div className="w-[90%] max-w-7xl mx-auto flex flex-col items-center gap-y-10">
        <div className="flex flex-col items-center gap-y-3 text-center">
          <div className="flex items-center gap-x-2 text-[#fd9800]">
            <BsBuildingsFill aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">Our Services</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-[#0F172A]">
            Building Solutions for Every Vision
          </h2>
          <p className="max-w-2xl text-sm md:text-base text-[#454F5E] leading-relaxed">
            From concept to completion, we deliver dependable construction and engineering
            services tailored to your project.
          </p>
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[360px] rounded-2xl bg-white/70 border border-[#0F172A]/10 animate-pulse"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="text-red-600 text-center" role="status">
            {error}
          </p>
        )}

        {!loading && !error && services.length === 0 && (
          <p className="text-[#454F5E] text-center">No services available yet.</p>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full items-stretch">
            {services.slice(0, 4).map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              const image = resolveMediaUrl(service.image);
              return (
                <article
                  key={service.id ?? `${service.title ?? "service"}-${index}`}
                  className="group h-full flex flex-col bg-white rounded-2xl overflow-hidden border border-[#0F172A]/10 shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:border-[#fd9800]/60 transition-all duration-300"
                >
                  <div className="relative h-36 bg-gradient-to-br from-[#0F172A] to-[#243751] overflow-hidden">
                    {image ? (
                      <img
                        src={image}
                        alt={service.title || "Service image"}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_20%_20%,#fd9800_0,transparent_55%)]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-x-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fd9800] text-white shadow-md">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold tracking-widest text-white/85">
                        0{index + 1}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-y-3 p-5">
                    <h3 className="text-lg font-bold text-[#0F172A] leading-snug line-clamp-2 min-h-[3.25rem]">
                      {service.title || "Service"}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#454F5E] line-clamp-4 flex-1">
                      {stripHtml(service.description || "") || "Details coming soon."}
                    </p>
                    <div className="pt-3 border-t border-[#0F172A]/10">
                      <Link
                        to="/services"
                        className="inline-flex items-center gap-x-1.5 text-sm font-semibold text-[#0F172A] group-hover:text-[#fd9800] transition-colors duration-300"
                      >
                        Learn more
                        <FaChevronRight size={12} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <Link
          to="/services"
          className="inline-flex items-center gap-x-4 rounded-full border-2 border-[#0F172A] px-6 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#fd9800] hover:bg-[#fd9800] hover:text-white transition-all duration-300"
        >
          Explore Our Services
          <FaChevronRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};

export default OurServices;
