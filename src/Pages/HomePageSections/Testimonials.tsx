import { TiStarFullOutline } from "react-icons/ti";
import { useState, useEffect } from "react";
import { url } from "../../url";
import axios from "axios";

type Testimonial = {
  id?: number | string;
  name?: string;
  location?: string;
  message?: string;
  rating?: number | string;
  user_image?: string | null;
  company_icon?: string | null;
};

const Testimonials = () => {
  const rates = [1, 2, 3, 4, 5];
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
    <div className="w-screen flex flex-col py-6 md:min-h-[60vh] items-center justify-center md:py-12">
      <div className="w-[90%] flex flex-col mx-auto items-center">
        <p className="uppercase text-sm tracking-wide text-[#454F5E]">Testimonials</p>
        <h2 className="text-lg md:text-2xl mx-auto text-[#0F172A]">Honest Reviews from Our Customers</h2>

        {loading && <p className="py-6 text-[#454F5E]">Loading testimonials...</p>}
        {!loading && error && <p className="py-6 text-red-600" role="status">{error}</p>}
        {!loading && !error && testimonies.length === 0 && (
          <p className="py-6 text-[#454F5E]">Testimonials will appear here soon.</p>
        )}

        {!loading && !error && testimonies.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-x-12 md:py-12 w-full">
            {testimonies.slice(0, 6).map((testmony, index) => {
              const rating = Number(testmony.rating) || 0;
              return (
                <article key={testmony.id ?? `${testmony.name ?? "testimonial"}-${index}`} className="flex flex-col bg-[#FEF9E1] rounded-lg gap-y-4 py-9 px-4">
                  <div className="flex flex-row gap-x-3 items-center">
                    {testmony.user_image ? (
                      <img
                        src={testmony.user_image}
                        className="w-12 h-12 rounded-full object-cover"
                        alt={testmony.name || "Customer"}
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-[#e7ddbf] flex items-center justify-center text-[#0F172A] font-bold">
                        {(testmony.name || "C").charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold text-[#0F172A]">{testmony.name || "Customer"}</h3>
                      <p className="text-sm text-[#454F5E]">{testmony.location || ""}</p>
                    </div>
                  </div>
                  <p className="text-[#0F172A]">{testmony.message || ""}</p>
                  <div className="flex flex-row items-center justify-between py-3 gap-3">
                    <div className="flex flex-row gap-x-1" aria-label={`Rating: ${rating} out of 5`}>
                      {rates.map((item) => (
                        <TiStarFullOutline
                          size={22}
                          key={item}
                          color={rating < item ? "#9CA3AF" : "#F59E0B"}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    {testmony.company_icon ? (
                      <img
                        src={testmony.company_icon}
                        className="w-10 h-10 rounded-full object-cover"
                        alt={testmony.name ? `${testmony.name} company logo` : "Company logo"}
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Testimonials;
