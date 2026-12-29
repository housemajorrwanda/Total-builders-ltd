import { useState, useEffect } from "react";
import axios from "axios";
import { url } from "../../url";
import { BsBuildingsFill } from "react-icons/bs";
import {
  FaArrowRight,
  FaBuilding,
  FaDraftingCompass,
  FaHardHat,
  FaTimes,
  FaTools,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { resolveMediaUrl } from "../../utils/mediaUrl";
import { stripHtml } from "../../utils/sanitizeHtml";

type Service = {
  id?: number | string;
  title?: string;
  description?: string;
  image?: string;
};

const serviceIcons = [FaBuilding, FaHardHat, FaDraftingCompass, FaTools];

const AllServices = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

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

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  const selectedService = selectedIndex !== null ? services[selectedIndex] : null;
  const selectedImage = selectedService ? resolveMediaUrl(selectedService.image) : "";
  const SelectedIcon =
    selectedIndex !== null ? serviceIcons[selectedIndex % serviceIcons.length] : FaBuilding;

  return (
    <section className="w-full bg-[#FEF9E1] py-16 md:py-24">
      <div className="w-[90%] max-w-7xl mx-auto flex flex-col gap-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-x-2 text-[#fd9800] mb-3">
              <BsBuildingsFill aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                What we do
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#0F172A]">
              Engineering and construction services, delivered end to end
            </h2>
          </div>
          <div className="lg:max-w-sm lg:text-right">
            <p className="text-sm md:text-base leading-relaxed text-[#454F5E]">
              Practical expertise for every stage of your project, from early consultation to
              final handover.
            </p>
            {!loading && !error && services.length > 0 && (
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F172A]/60">
                {services.length} professional services
              </p>
            )}
          </div>
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="h-[420px] rounded-3xl bg-white/70 border border-[#0F172A]/10 animate-pulse"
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
          <div className="rounded-3xl border border-dashed border-[#0F172A]/20 bg-white/60 px-6 py-16 text-center">
            <p className="text-[#454F5E]">No services available yet.</p>
          </div>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full items-stretch">
            {services.map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              const image = resolveMediaUrl(service.image);
              const details = stripHtml(service.description || "");
              return (
                <article
                  key={service.id ?? `${service.title ?? "service"}-${index}`}
                  className="group h-full flex flex-col overflow-hidden rounded-3xl border border-[#0F172A]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#fd9800]/50 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#243751]">
                    {image ? (
                      <img
                        src={image}
                        alt={service.title || "Service image"}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-white/45">
                        <Icon size={56} aria-hidden="true" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0F172A] shadow-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute bottom-0 left-6 flex h-12 w-12 translate-y-1/2 items-center justify-center rounded-2xl border-4 border-white bg-[#fd9800] text-white shadow-md">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-y-3 px-6 pb-6 pt-9">
                    <h3 className="text-xl font-bold leading-snug text-[#0F172A] line-clamp-2 min-h-[3.5rem]">
                      {service.title || "Service"}
                    </h3>
                    <p className="flex-1 text-sm leading-relaxed text-[#454F5E] line-clamp-4">
                      {details || "Details coming soon."}
                    </p>
                    <div className="mt-2 border-t border-[#0F172A]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(index)}
                        className="inline-flex items-center gap-x-2 text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#fd9800] focus:outline-none focus-visible:text-[#fd9800]"
                      >
                        View service details
                        <FaArrowRight
                          size={12}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] px-6 py-8 md:px-10 md:py-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#fd9800]/15 blur-3xl" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl">
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  Need a tailored solution?
                </h3>
                <p className="mt-2 text-sm md:text-base leading-relaxed text-slate-300">
                  Tell us about your project and our team will recommend the right expertise,
                  timeline, and next steps.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-x-2 rounded-full bg-[#fd9800] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e88600]"
                >
                  Talk to our team
                  <FaArrowRight size={12} aria-hidden="true" />
                </Link>
                <Link
                  to="/free-quote"
                  className="inline-flex items-center rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#0F172A]"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {selectedService && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-dialog-title"
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >
            <button
              type="button"
              autoFocus
              onClick={() => setSelectedIndex(null)}
              aria-label="Close service details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0F172A]/75 text-white transition-colors hover:bg-[#fd9800] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <FaTimes size={16} aria-hidden="true" />
            </button>

            <div className="relative h-56 md:h-64 bg-gradient-to-br from-[#0F172A] to-[#243751]">
              {selectedImage ? (
                <img
                  src={selectedImage}
                  alt={selectedService.title || "Service image"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-white/45">
                  <SelectedIcon size={64} aria-hidden="true" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 to-transparent" />
              <div className="absolute bottom-5 left-6 flex items-center gap-x-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fd9800] text-white shadow-lg">
                  <SelectedIcon size={20} aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
                  Service {String(selectedIndex + 1).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-y-4 p-6 md:p-8">
              <h3 id="service-dialog-title" className="text-2xl md:text-3xl font-bold text-[#0F172A]">
                {selectedService.title || "Service"}
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-[#454F5E]">
                {stripHtml(selectedService.description || "") || "Details coming soon."}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  onClick={() => setSelectedIndex(null)}
                  className="inline-flex items-center gap-x-2 rounded-full bg-[#fd9800] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e88600]"
                >
                  Inquire about this service
                  <FaArrowRight size={12} aria-hidden="true" />
                </Link>
                <Link
                  to="/free-quote"
                  onClick={() => setSelectedIndex(null)}
                  className="inline-flex items-center rounded-full border-2 border-[#0F172A] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AllServices;
