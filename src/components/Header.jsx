import { useState } from "react";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#", active: true },
    { name: "Movies", href: "#" },
    { name: "Cinemas", href: "#" },
    { name: "Experiences", href: "#" },
    { name: "Private Events", href: "#" },
    { name: "Loyalty", href: "#" },
  ];

  return (
    <header className="w-full bg-[#1a1a1a] text-white flex justify-center items-center gap-2">
      {/* desktop */}
      <div className="hidden w-[1025px] lg:flex items-center justify-between pb-6 pt-2">
 
        <img
          src="https://cuecinemas.com/IT-CDN/Themes/CUE/Images/cuecinemas.png"
          alt="Cue Cinemas"
          className="h-14"
        />

       
        <nav className="flex space-x-8 mt-[-10px] text-[18px]">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className={`px-2 py-1 ${
                link.active
                  ? "bg-[#fdc729] text-black font-medium"
                  : "text-white"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>

      {/* mobile */}
      <div className="flex lg:hidden items-center justify-between px-4 py-2">
        
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-white text-2xl"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>

       
        <img
          src="https://cuecinemas.com/IT-CDN/Themes/CUE/Images/cuecinemas.png"
          alt="Cue Cinemas"
          className="h-10 mx-auto"
        />
      </div>

    
      {mobileOpen && (
        <nav className="lg:hidden bg-black flex flex-col space-y-4 px-6 py-4">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className={`${
                link.active
                  ? "bg-[#fdc729] text-black font-bold px-2 py-1"
                  : "text-white"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
