import { IoMdArrowDropright, IoMdArrowDropleft } from "react-icons/io";
import { useRef } from "react";

const MovieSlider = ({movies}) => {
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 300;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "auto",
    });
  };

  return (
    <section className="relative w-[691.2px] h-[460px] border-2 border-[#4a4a4a] flex overflow-hidden mt-2">
  
      <div className="w-[3%] h-full bg-[#262729] flex items-center justify-center">
        <button onClick={() => handleScroll("left")} className="text-white">
          <IoMdArrowDropleft size={30} />
        </button>
      </div>

    
      <div
        ref={scrollRef}
        className="movie-scroll flex-1 h-full overflow-x-auto overflow-y-hidden pt-3 pl-4 pr-4"
      >
        <div className="grid grid-rows-2 auto-cols-max grid-flow-col gap-6">
          {movies.map((movie, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center"
            >
              {/* Poster */}
              <a href={movie.link}>
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-[104px] h-[155px] object-cover rounded-md shadow-md"
                />
              </a>


              <div className="mt-2 flex items-center gap-2">
                <img
                  src={movie.ratingIcon}
                  alt={movie.ratingAlt}
                  className="w-5 h-5"
                />
                <span className="text-white text-sm font-semibold truncate max-w-[160px]">
                  {movie.title}
                </span>
              </div>

            
              <a href={movie.link} className="text-[#fdc729] text-sm mt-1">
                Buy Tickets
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="w-[3%] h-full bg-[#262729] flex items-center justify-center">
        <button onClick={() => handleScroll("right")} className="text-white">
          <IoMdArrowDropright size={30} />
        </button>
      </div>
    </section>
  );
};

export default MovieSlider;
