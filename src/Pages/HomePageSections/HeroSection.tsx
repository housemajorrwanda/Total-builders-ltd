import { useEffect, useState } from "react";
import Road from "../../assets/home1.jpeg";
import Road1 from "../../assets/home 2.jpeg";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";

const slides = [
  { img: Road, text: "We built the Best" },
  { img: Road1, text: "We built the Best" },
];

const HeroSection = () => {
  const [current, setCurrentSlide] = useState(0);
  const [previous, setPrevious] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = (index: number) => {
    setCurrentSlide((curr) => {
      if (index === curr) return curr;
      setPrevious(curr);
      setIsAnimating(true);
      window.setTimeout(() => setIsAnimating(false), 700);
      return index;
    });
  };

  const nextSlide = () => {
    setCurrentSlide((curr) => {
      const next = (curr + 1) % slides.length;
      setPrevious(curr);
      setIsAnimating(true);
      window.setTimeout(() => setIsAnimating(false), 700);
      return next;
    });
  };

  const prevSlide = () => {
    setCurrentSlide((curr) => {
      const prev = (curr - 1 + slides.length) % slides.length;
      setPrevious(curr);
      setIsAnimating(true);
      window.setTimeout(() => setIsAnimating(false), 700);
      return prev;
    });
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((curr) => {
        const next = (curr + 1) % slides.length;
        setPrevious(curr);
        setIsAnimating(true);
        window.setTimeout(() => setIsAnimating(false), 700);
        return next;
      });
    }, 5000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[80vh] w-screen overflow-hidden pt-[80px]">
      {/* Sliding Backgrounds */}
      <div className="absolute inset-0 z-0">
        <div
          className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out ${
            isAnimating ? "-translate-y-full" : "translate-y-0"
          }`}
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.9)), url(${slides[previous].img})`,
          }}
        />
        <div
          className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out ${
            isAnimating ? "translate-y-0" : "translate-y-full"
          }`}
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.9)), url(${slides[current].img})`,
          }}
        />
      </div>

      {/* Foreground Text */}
      <div className="relative z-20 w-[80%] mx-auto flex flex-col h-full justify-center items-center md:items-start text-white">
        <div className="md:w-[50vw] w-[90vw] flex-wrap flex flex-col py-12 md:py-20">
          <h1 className="font-bold text-lg md:text-4xl leading-relaxed">
            Total Builders, we go beyond traditional construction. we build
            trust, long-lasting partnerships, and resilient structures that
            shape communities.
          </h1>
        </div>
        <div className="flex flex-row font-semibold md:text-lg items-center gap-x-4">
          <Link to='/about' className="rounded-full py-3 px-5 text-white bg-[#fd9800] cursor-pointer">
            Learn More
          </Link>
          <Link to='/contact' className="rounded-full py-3 px-5 text-white border-3 border-white hover:bg-[#fd9800] hover:border-0 ease-in duration-200 cursor-pointer">
            Contact us
          </Link>
        </div>
      </div>

      {/* Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute top-1/2 left-4 transform -translate-y-1/2 z-30 text-white bg-black/20 hover:bg-black/40 p-2 rounded-full"
      >
        <IoIosArrowBack size={24} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute top-1/2 right-4 transform -translate-y-1/2 z-30 text-white bg-black/20 hover:bg-black/40 p-2 rounded-full"
      >
        <IoIosArrowForward size={24} aria-hidden="true" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-[10vw] transform -translate-x-1/2 flex space-x-3 z-30">
        {slides.map((_, index) => (
          <button
            type="button"
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current ? "true" : undefined}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              index === current ? "bg-[#fd9800]" : "bg-white opacity-50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
