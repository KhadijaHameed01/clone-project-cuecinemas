import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-[#ffbf00]">
      <div className="w-[1025px] mx-auto px-4 py-6">
        
      
        <div className="grid grid-cols-3 gap-8 text-[16px] w-[70%] mx-auto">
          <div className="flex flex-col space-y-2">
            <a href="#" className="hover:text-white">Home</a>
            <a href="#" className="hover:text-white">Now Showing</a>
            <a href="#" className="hover:text-white">Coming Soon</a>
          </div>
          <div className="flex flex-col space-y-2">
            <a href="#" className="hover:text-white">Cinemas</a>
            <a href="#" className="hover:text-white">Events & Experiences</a>
            <a href="#" className="hover:text-white">Loyalty</a>
          </div>
          <div className="flex flex-col space-y-2">
            <a href="#" className="hover:text-white">Gift Ideas</a>
            <a href="#" className="hover:text-white">Ratings</a>
            <a href="#" className="hover:text-white">Contact Us</a>
          </div>
        </div>

  
        <hr className="border-gray-700 my-6 w-full" />

        
        <div className="w-full flex flex-col md:flex-row items-center justify-between text-xs space-y-3 md:space-y-0">
          

          <div className="flex space-x-2 text-[12px]">
            <a href="#">Terms & Conditions</a>
            <span>|</span>
            <a href="#">FAQ</a>
          </div>

   
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-2">
            <img
              src="https://cuecinemas.com/IT-CDN/Themes/CUE/Images/Google-Play-Button.png"
              alt="UBL"
              className="h-6 w-auto"
            />
            <span className="hidden md:inline text-[14px]">UBL Our Payment Partner</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
