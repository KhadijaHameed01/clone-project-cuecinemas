import { useState } from "react";

const HeroComponent = () => {
  const [current, setCurrent] = useState(0);

  const heroSlides = [
    {
      image: "https://cuecinemas.com/IT-CDN/Themes/CUE/Images/Banner.jpg",
      link: "https://cuecinemas.com/browsing",
    },
    {
      image: "https://cuecinemas.com/IT-CDN/Themes/CUE/Images/1.jpg",
      link: "#",
    },
    {
      image: "https://cuecinemas.com/IT-CDN/Themes/CUE/Images/Banner.jpg",
      link: "https://cuecinemas.com/browsing",
    },
  ];

  return (
    <section className="hidden lg:flex w-full mx-auto px-4 sm:px-6 lg:px-8 overflow-x-hidden flex-col items-center">
      {/* Slider Container */}
      <div className="relative h-[310px] w-[1025px] overflow-hidden border-2 border-[#38322e]">
        <a href={heroSlides[current].link}>
          <img
            src={heroSlides[current].image}
            alt={`Slide ${current + 1}`}
            className="w-full h-full object-cover"
          />
        </a>
      </div>

      {/* Dots */}
      <div className="flex space-x-1.5 mt-4">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2.5 h-2.5 rounded-full ${
              current === index ? "bg-[#fdc729]" : "bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroComponent;
