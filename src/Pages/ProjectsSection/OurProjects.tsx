import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { url } from "../../url";
import { BsBuildingsFill } from "react-icons/bs";
import { sanitizeHtml } from "../../utils/sanitizeHtml";

interface ProjectImage {
  id?: number | string;
  image: string;
}

interface Project {
  id: number | string;
  thumbnail?: string | null;
  images: ProjectImage[];
  title?: string;
  description?: string | null;
  duration?: string | null;
  location?: string | null;
}

const OurProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [project, setProject] = useState<Project | null>(null);
  const [scrollPositon, setScrollPosition] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    axios
      .get<Project[]>(`${url}/api/projects/`)
      .then((res) => {
        if (!active) return;
        const data = Array.isArray(res.data) ? res.data : [];
        setProjects(
          data.map((p) => ({
            ...p,
            images: Array.isArray(p.images) ? p.images : [],
          }))
        );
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

  const handleCloseModal = () => {
    setModalVisible(false);
    setTimeout(() => {
      setProject(null);
      window.scrollTo({ top: scrollPositon, behavior: "smooth" });
    }, 300);
  };

  useEffect(() => {
    if (project) {
      setModalVisible(true);
      setActiveImageIndex(0);
    }
  }, [project]);

  const images = project?.images ?? [];
  const handlePrevImage = () => {
    if (images.length === 0) return;
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    if (images.length === 0) return;
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex flex-col w-screen py-7 md:py-12 bg-[#FEF9E1]">
      <div className="flex flex-col w-[90vw] mx-auto md:w-[80vw] items-center">
        <div className="flex flex-row items-center gap-x-2 ">
          <BsBuildingsFill aria-hidden="true" />
          <p className="text-xs md:text-sm font-bold uppercase">Our Projects</p>
        </div>
        <h2 className="text-2xl md:text-4xl text-[#0F172A]">Our Stunning Projects</h2>

        {loading && <p className="py-8 text-[#454F5E]">Loading projects...</p>}
        {!loading && error && <p className="py-8 text-red-600" role="status">{error}</p>}
        {!loading && !error && projects.length === 0 && (
          <p className="py-8 text-[#454F5E]">Projects will appear here soon.</p>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="w-[90vw] md:w-[80vw] mx-auto py-5 md:py-12 grid grid-cols-1 md:grid-cols-3 gap-y-4 md:gap-7">
            {projects.map((item) => (
              <button
                type="button"
                onClick={() => {
                  setScrollPosition(window.scrollY);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  setProject(item);
                }}
                key={item.id}
                className="rounded-xl md:rounded-2xl group flex flex-col cursor-pointer shadow-md hover:shadow-lg transition duration-300 overflow-hidden text-left bg-white"
              >
                {item.thumbnail ? (
                  <img
                    src={item.thumbnail}
                    className="w-[100%] h-64 md:h-72 object-cover rounded-t-xl md:rounded-t-2xl"
                    alt={item.title || "Project thumbnail"}
                    loading="lazy"
                  />
                ) : (
                  <div className="w-[100%] h-64 md:h-72 bg-[#d9d2b8] flex items-center justify-center text-[#454F5E] rounded-t-xl md:rounded-t-2xl">
                    No image
                  </div>
                )}

                <div className="bg-white px-4 py-5 text-center space-y-1 opacity-90 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-in-out">
                  <h3 className="text-lg font-semibold text-gray-800">{item.title || "Untitled project"}</h3>
                  {item.duration && <p className="text-sm text-gray-600">{item.duration}</p>}
                  {item.location && <p className="text-sm text-gray-600">{item.location}</p>}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {project && (
        <div
          className="fixed inset-0 z-50 bg-black/30 flex justify-end overflow-y-auto"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-label={project.title || "Project details"}
        >
          <div
            ref={modalRef}
            className={`h-full overflow-y-auto w-full md:w-[70vw] bg-white flex flex-col px-3 md:rounded-tl-[4rem] items-center relative transform transition-transform duration-300 ${
              modalVisible ? "translate-x-0" : "translate-x-full"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-3xl leading-none text-[#0F172A]"
              aria-label="Close project details"
              type="button"
            >
              &times;
            </button>

            <h2 className="text-2xl font-bold my-6 px-10 text-center text-[#0F172A]">{project.title || "Project details"}</h2>

            <div className="w-full px-4 pb-10">
              <div className="relative w-full max-w-3xl mx-auto">
                {images.length > 0 ? (
                  <img
                    src={images[Math.min(activeImageIndex, images.length - 1)]?.image}
                    alt={project.title ? `${project.title} image ${activeImageIndex + 1}` : "Project image"}
                    className="w-full h-96 object-cover rounded-lg bg-[#f3f3f3]"
                  />
                ) : project.thumbnail ? (
                  <img
                    src={project.thumbnail}
                    alt={project.title || "Project image"}
                    className="w-full h-96 object-cover rounded-lg bg-[#f3f3f3]"
                  />
                ) : (
                  <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                    <p className="text-[#454F5E]">No images available</p>
                  </div>
                )}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow hover:bg-gray-100"
                      aria-label="Previous image"
                      type="button"
                    >
                      &lt;
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow hover:bg-gray-100"
                      aria-label="Next image"
                      type="button"
                    >
                      &gt;
                    </button>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="flex flex-row gap-2 mt-4 overflow-x-auto items-center justify-center pb-2">
                  {images.map((img, index) => (
                    <button
                      key={img.id ?? `${img.image}-${index}`}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      className={`rounded border-2 ${index === activeImageIndex ? "border-[#fd9800]" : "border-transparent"}`}
                      aria-label={`Show image ${index + 1}`}
                    >
                      <img src={img.image} alt="" className="w-20 h-20 object-cover rounded" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}

              {(project.location || project.duration) && (
                <div className="max-w-3xl mx-auto mt-6 text-sm text-[#454F5E] flex flex-wrap gap-x-6 gap-y-1">
                  {project.location && <p><span className="font-semibold text-[#0F172A]">Location:</span> {project.location}</p>}
                  {project.duration && <p><span className="font-semibold text-[#0F172A]">Duration:</span> {project.duration}</p>}
                </div>
              )}

              {project.description ? (
                <div
                  className="prose max-w-3xl mx-auto mt-6 text-[#0F172A]"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(project.description) }}
                />
              ) : (
                <p className="max-w-3xl mx-auto mt-6 text-[#454F5E]">No description available for this project yet.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OurProjects;
