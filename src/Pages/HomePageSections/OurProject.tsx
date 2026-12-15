import { FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { url } from "../../url";

type Project = {
  id?: number | string;
  title?: string;
  thumbnail?: string;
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
    <div className="flex flex-col w-screen md:min-h-[70vh] py-4 md:py-12 justify-center bg-[#FEF9E1]">
      <div className="w-[90%] mx-auto flex flex-col gap-y-3 md:gap-y-12 items-center ">
        <div className="flex flex-col items-center">
          <p className="text-[#0F172A] uppercase tracking-wide">Our Projects</p>
          <h2 className="text-[#0f172a] text-xl md:text-3xl">Our Stunning Projects</h2>
        </div>

        {loading && <p className="text-[#454F5E]">Loading projects...</p>}
        {!loading && error && <p className="text-red-600" role="status">{error}</p>}
        {!loading && !error && projects.length === 0 && (
          <p className="text-[#454F5E]">Projects will appear here soon.</p>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="grid grid-cols-1 not-md:gap-y-2 md:grid-cols-3 gap-x-5 w-full">
            {projects.slice(0, 3).map((project, index) => (
              <div
                key={project.id ?? `${project.title ?? "project"}-${index}`}
                className="relative overflow-clip group rounded-xl flex flex-col min-h-[220px] bg-[#d9d2b8]"
              >
                <div className="absolute group-hover:inset-0 bg-black/50 -translate-y-[120%] group-hover:translate-y-0 ease-in-out duration-300"></div>
                {project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={project.title || "Project image"}
                    className="w-[100%] h-[100%] object-cover min-h-[220px]"
                    loading="lazy"
                  />
                ) : (
                  <div className="min-h-[220px] flex items-center justify-center text-[#454F5E] px-4 text-center">
                    {project.title || "Project"}
                  </div>
                )}
                <p className="absolute top-[35%] left-[10%] w-[80%] mx-auto text-white font-bold capitalize text-center translate-y-[100vh] group-hover:translate-y-0 ease-in-out duration-300">
                  {project.title || "Project"}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="border-2 border-[#0F172A] rounded-full py-3 md:my-10 px-5 flex flex-row items-center gap-x-5 hover:border-[#fd9800] hover:text-white hover:font-bold hover:bg-[#fd9800] hover:cursor-pointer ease-in-out duration-300">
          <Link to="/projects">Explore Our Projects</Link>
          <FaChevronRight aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

export default OurProject;
