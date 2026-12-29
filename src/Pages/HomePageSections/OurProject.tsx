import { useState, useEffect } from "react";
import { BsBuildingsFill } from "react-icons/bs";
import { FaChevronRight, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import { url } from "../../url";
import { resolveMediaUrl } from "../../utils/mediaUrl";
import { stripHtml } from "../../utils/sanitizeHtml";

type Project = {
  id?: number | string;
  title?: string;
  thumbnail?: string;
  location?: string;
  duration?: string;
  description?: string;
};

const OurProject = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    axios
      .get<Project[]>(`${url}/api/projects/`)
      .then((res) => {
        if (!active) return;
        setProjects(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        if (!active) return;
        console.error("Failed to fetch projects:", err);
        setError("Unable to load projects right now.");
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
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">Our Projects</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-[#0F172A]">Our Stunning Projects</h2>
          <p className="max-w-2xl text-sm md:text-base text-[#454F5E] leading-relaxed">
            A closer look at the structures and spaces we have brought to life for our clients.
          </p>
        </div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-[420px] rounded-2xl bg-white/70 border border-[#0F172A]/10 animate-pulse"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="text-red-600 text-center" role="status">
            {error}
          </p>
        )}

        {!loading && !error && projects.length === 0 && (
          <p className="text-[#454F5E] text-center">Projects will appear here soon.</p>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-stretch">
            {projects.slice(0, 3).map((project, index) => {
              const thumbnail = resolveMediaUrl(project.thumbnail);
              const summary = stripHtml(project.description || "");
              return (
                <article
                  key={project.id ?? `${project.title ?? "project"}-${index}`}
                  className="group h-full flex flex-col bg-white rounded-2xl overflow-hidden border border-[#0F172A]/10 shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:border-[#fd9800]/60 transition-all duration-300"
                >
                  <div className="relative h-56 md:h-60 bg-gradient-to-br from-[#0F172A] to-[#243751] overflow-hidden">
                    {thumbnail ? (
                      <img
                        src={thumbnail}
                        alt={project.title || "Project image"}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-white/60">
                        <BsBuildingsFill size={48} aria-hidden="true" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-[#fd9800] px-3 py-1 text-xs font-semibold text-white shadow-md">
                      0{index + 1}
                    </span>
                    {project.location && (
                      <span className="absolute bottom-4 left-4 inline-flex items-center gap-x-1.5 rounded-full bg-[#0F172A]/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                        <FaMapMarkerAlt size={11} aria-hidden="true" />
                        {project.location}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-y-3 p-5">
                    <h3 className="text-lg font-bold text-[#0F172A] leading-snug line-clamp-2 min-h-[3.25rem] capitalize">
                      {project.title || "Project"}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#454F5E] line-clamp-3 flex-1">
                      {summary || "More details about this project coming soon."}
                    </p>
                    {project.duration && (
                      <div className="flex items-center gap-x-1.5 text-xs text-[#454F5E]">
                        <FaClock size={12} aria-hidden="true" />
                        {project.duration}
                      </div>
                    )}
                    <div className="pt-3 border-t border-[#0F172A]/10">
                      <Link
                        to="/projects"
                        className="inline-flex items-center gap-x-1.5 text-sm font-semibold text-[#0F172A] group-hover:text-[#fd9800] transition-colors duration-300"
                      >
                        View project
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
          to="/projects"
          className="inline-flex items-center gap-x-4 rounded-full border-2 border-[#0F172A] px-6 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#fd9800] hover:bg-[#fd9800] hover:text-white transition-all duration-300"
        >
          Explore Our Projects
          <FaChevronRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};

export default OurProject;
