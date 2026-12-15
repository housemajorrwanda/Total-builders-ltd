import IdeaImage from "../../assets/TotalImages/ideas.jpeg";
import { BsBuildingsFill } from "react-icons/bs";

const GivingBack = () => {
  return (
    <div className="w-screen flex flex-col py-4 md:py-12">
      <div className="w-[80vw] mx-auto flex flex-col md:flex-row items-center gap-x-4 md:gap-x-12">
        <div className="overflow-clip h-[70vh] flex-1 w-[100%] md:w-[70%] rounded-lg md:rounded-2xl">
          <img
            src={IdeaImage}
            className="w-[100%] h-[100%] object-cover"
            alt="Community involvement and ideas"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col flex-1 gap-y-2 md:gap-y-4 not-md:py-4">
          <div className="flex flex-row items-center gap-x-2">
            <BsBuildingsFill aria-hidden="true" />
            <p className="text-sm">SHARING IDEAS</p>
          </div>
          <h3 className="text-lg md:text-5xl">
            Community <br /> Involvement
          </h3>
          <p className="text-[#454F5E]">
            We believe in supporting our community and giving back through various initiatives. Whether it is
            volunteering for local projects or supporting environmental education programs, we are dedicated to
            making a positive impact.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GivingBack;
