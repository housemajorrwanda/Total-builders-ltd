import { TiStarFullOutline } from "react-icons/ti";
import { FaQuoteLeft } from "react-icons/fa";
import { BsFillChatSquareQuoteFill } from "react-icons/bs";
import { useState, useEffect } from "react";
import { url } from "../../url";
import axios from "axios";
import { resolveMediaUrl } from "../../utils/mediaUrl";

type Testimonial = {
  id?: number | string;
  name?: string;
  location?: string;
  message?: string;
  rating?: number | string;
  user_image?: string | null;
  company_icon?: string | null;
};

const rates = [1, 2, 3, 4, 5];

const Testimonials = () => {
  const [testimonies, setTestimonies] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    axios
      .get<Testimonial[]>(`${url}/api/testimonials/`)
      .then((res) => {
        if (!active) return;
        setTestimonies(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        if (!active) return;
        console.error("Failed to fetch testimonials:", err);
        setError("Unable to load testimonials right now.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="w-full bg-white py-16 md:py-24">
      <div className="w-[90%] max-w-7xl mx-auto flex flex-col items-center gap-y-10">
        <div className="flex flex-col items-center gap-y-3 text-center">
          <div className="flex items-center gap-x-2 text-[#fd9800]">
            <BsFillChatSquareQuoteFill aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">Testimonials</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-[#0F172A]">
            Honest Reviews from Our Clients
          </h2>
          <p className="max-w-2xl text-sm md:text-base text-[#454F5E] leading-relaxed">
            Real feedback from the people and organizations we have worked alongside.
          </p>
        </div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-64 rounded-2xl bg-[#FEF9E1]/60 border border-[#0F172A]/10 animate-pulse"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="text-red-600 text-center" role="status">
            {error}
          </p>
        )}

        {!loading && !error && testimonies.length === 0 && (
          <p className="text-[#454F5E] text-center">Testimonials will appear here soon.</p>
        )}

        {!loading && !error && testimonies.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full items-stretch">
            {testimonies.slice(0, 6).map((testimony, index) => {
              const rating = Number(testimony.rating) || 0;
              const userImage = resolveMediaUrl(testimony.user_image);
              const companyIcon = resolveMediaUrl(testimony.company_icon);
              const name = testimony.name || "Customer";
              return (
                <article
                  key={testimony.id ?? `${name}-${index}`}
                  className="group h-full flex flex-col gap-y-4 rounded-2xl border border-[#0F172A]/10 bg-[#FEF9E1]/50 p-6 hover:border-[#fd9800]/60 hover:bg-[#FEF9E1] hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <FaQuoteLeft size={24} className="text-[#fd9800]" aria-hidden="true" />
                    <div className="flex items-center gap-x-0.5" aria-label={`Rating: ${rating} out of 5`}>
                      {rates.map((item) => (
                        <TiStarFullOutline
                          size={16}
                          key={item}
                          color={rating < item ? "#CBD5E1" : "#F59E0B"}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#0F172A] line-clamp-6 flex-1">
                    {testimony.message || ""}
                  </p>

                  <div className="flex items-center gap-x-3 pt-4 border-t border-[#0F172A]/10">
                    {userImage ? (
                      <img
                        src={userImage}
                        alt={name}
                        loading="lazy"
                        className="h-11 w-11 rounded-full object-cover border-2 border-white shadow-sm"
                      />
                    ) : (
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0F172A] text-sm font-bold text-white">
                        {name.charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-[#0F172A] truncate">{name}</h3>
                      {testimony.location && (
                        <p className="text-xs text-[#454F5E] truncate">{testimony.location}</p>
                      )}
                    </div>
                    {companyIcon && (
                      <img
                        src={companyIcon}
                        alt={`${name} company logo`}
                        loading="lazy"
                        className="h-9 w-9 rounded-full object-cover bg-white p-1"
                      />
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
