import { BsBuildingsFill } from "react-icons/bs";
import { FaLinkedin } from "react-icons/fa6";
import { useState, useEffect } from "react";
import axios from "axios";
import { url } from "../../url";

type TeamMember = {
  id?: number | string;
  image?: string;
  name?: string;
  position?: string;
  linkedlin?: string;
};

const OurTeam = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    axios
      .get<TeamMember[]>(`${url}/api/team/`)
      .then((res) => {
        if (!active) return;
        setTeam(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        if (!active) return;
        console.error("Failed to fetch team:", err);
        setError("Unable to load team members right now.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="w-screen bg-[#FEF9E1] text-[#183030] py-4 md:py-12">
      <div className="w-[80vw] mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center py-4 w-full">
          <div className="flex flex-row items-center gap-x-2">
            <BsBuildingsFill aria-hidden="true" />
            <p className="text-[#183030] text-sm font-semibold">THE TEAM</p>
          </div>
          <h2 className="text-lg md:text-5xl mt-2">Meet Our Team</h2>
          {loading && <p className="py-8 text-[#454F5E]">Loading team...</p>}
          {!loading && error && <p className="py-8 text-red-600" role="status">{error}</p>}
          {!loading && !error && team.length === 0 && (
            <p className="py-8 text-[#454F5E]">Team profiles will appear here soon.</p>
          )}
          {!loading && !error && team.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-6 py-6 md:py-10 w-full">
              {team.map((member, index) => (
                <div key={member.id ?? `${member.name ?? "member"}-${index}`} className="flex flex-col">
                  {member.image ? (
                    <img
                      src={member.image}
                      className="rounded-xl w-full h-[45vh] object-cover bg-[#d9d2b8]"
                      alt={member.name || "Team member"}
                      loading="lazy"
                    />
                  ) : (
                    <div className="rounded-xl w-full h-[45vh] bg-[#d9d2b8] flex items-center justify-center text-[#454F5E]">
                      Photo coming soon
                    </div>
                  )}
                  <div className="flex flex-col gap-y-2 py-3 md:py-5">
                    <h3 className="text-lg md:text-2xl font-semibold">{member.name || "Team member"}</h3>
                    {member.position && <p className="text-[#454F5E]">{member.position}</p>}
                    {member.linkedlin ? (
                      <a
                        href={member.linkedlin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={member.name ? `${member.name} on LinkedIn` : "LinkedIn profile"}
                        className="w-fit hover:text-[#0A66C2] transition-colors"
                      >
                        <FaLinkedin size={28} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OurTeam;
