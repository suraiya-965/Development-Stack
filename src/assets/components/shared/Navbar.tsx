
import logo from "../../logo-text.png";
import { FaAlignJustify } from "react-icons/fa";

const Navbar = () => {
  return (
   <nav className="w-full bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1200px] h-[80px] mx-auto px-6 flex items-center justify-between">

        {/* Mobile Menu */}
        <div className="xl:hidden">
          <FaAlignJustify className="text-xl text-gray-900" />
        </div>

        {/* Logo */}
        <div>
          <img
            src={logo}
            alt="Logo"
            className="w-[170px] h-auto"
          />
        </div>

        {/* Navigation */}
        <div className="hidden xl:flex items-center gap-7">
          <a href="#" className="text-pink-600 font-medium">
            Home
          </a>
          <a href="#" className="hover:text-pink-600">
            Technologies
          </a>
          <a href="#" className="hover:text-pink-600">
            Projects
          </a>
          <a href="#" className="hover:text-pink-600">
            About
          </a>
          <a href="#" className="hover:text-pink-600">
            Contact
          </a>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-5">
          <button className="text-gray-600 hover:text-pink-600">
            Sign In
          </button>

          <button className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-full">
            Sign Up
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
