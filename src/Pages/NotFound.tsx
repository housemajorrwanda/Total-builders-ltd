import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col">
      <div className="bg-[#0F172A] pt-28 pb-12 text-white">
        <div className="w-[90%] mx-auto text-center">
          <p className="text-[#fd9800] font-bold text-lg mb-2">404</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-3">Page not found</h1>
          <p className="text-white/80 max-w-xl mx-auto">
            The page you’re looking for doesn’t exist or may have been moved.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-16 bg-[#FEF9E1]">
        <div className="max-w-xl text-center">
          <p className="text-[#454F5E] mb-8">
            Check the address, or use one of the links below to get back on track.
          </p>
          <div className="flex flex-row gap-4 justify-center flex-wrap">
            <Link
              to="/"
              className="rounded-full py-3 px-6 text-white bg-[#fd9800] hover:brightness-110 font-semibold"
            >
              Go to Home
            </Link>
            <Link
              to="/contact"
              className="rounded-full py-3 px-6 text-[#0F172A] border-2 border-[#0F172A] hover:bg-[#0F172A] hover:text-white transition-colors font-semibold"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
