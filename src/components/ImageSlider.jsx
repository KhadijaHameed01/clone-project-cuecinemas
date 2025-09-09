import { useState } from "react";

const ImageSlider = ({ slideImages, width, height }) => {
  const [current, setCurrent] = useState(0);

  return (
    <div style={{ width, height }} className="mt-4 mb-4 lg:block hidden">
    
      <img
        src={slideImages[current]}
        alt={`Slide ${current + 1}`}
        style={{ width: "100%", height: "100%" }}
        className="object-cover border-2 border-[#38322e]"
      />


      <div className="flex justify-center space-x-2 mt-2">
        {slideImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2.5 h-2.5 rounded-full ${
              current === index ? "bg-[#fdc729]" : "bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
