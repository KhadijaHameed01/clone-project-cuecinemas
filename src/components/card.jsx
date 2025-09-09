import { useState } from "react";

const Card = () => {
  const [visibleInput, setVisibleInput] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheck = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };

  return (
    <div
      className={`w-full h-[300px] flex flex-col cursor-pointer mt-5 p-4
        ${visibleInput ? "bg-[#333333]" : "bg-card bg-cover"}`}
      onClick={() => setVisibleInput(true)}
    >
      {visibleInput && (
        <div className="flex flex-col items-start space-y-4 w-full max-w-xs">
          {!loading && (
            <>
              <label htmlFor="text" className="w-full text-white">
                Card Number:
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-[90%] h-[20px] px-3 border-1 border-gray-600 rounded-sm mt-1"
                />
              </label>

              <div className="w-full flex justify-center">
                <button
                  onClick={handleCheck}
                  className="px-6 py-1 border-4 border-[#fdc729] rounded-md text-white font-bold"
                >
                  Check Now
                </button>
              </div>
            </>
          )}

       
          {loading && (
            <div className="flex justify-center items-center w-full">
              <img
                src="https://cuecinemas.com/IT-CDN/Themes/CUE/Images/Icon_Loading_Light.gif"
                alt="Loading..."
                className="w-[50%]"
              />
            </div>
          )}


          {!loading && !inputValue && (
            <p className="font-gotham text-white text-sm text-start pt-6">
              The gift card system is not available at the moment. Try again
              later.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Card;
