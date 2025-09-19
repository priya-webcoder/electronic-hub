import { useState } from "react";
import { FiMenu, FiX, FiShoppingCart, FiSearch } from "react-icons/fi";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Header = () => {
  const bag = useSelector((store) => store.bag);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {" "}
        {/* Added container */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-white font-bold text-2xl">
              <img
                src="/electronics icon.png"
                alt="electronics-Hub"
                className="h-10 w-auto object-contain hover:scale-105 transition-transform duration-200 ease-in-out"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a
              href="/"
              className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Home
            </a>
            <a
              href="/"
              className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Products
            </a>
            <a
              href="/"
              className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Deals
            </a>
            <a
              href="/"
              className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
            >
              Support
            </a>
          </nav>

          {/* Search and Cart */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="bg-white/10 text-white placeholder-gray-300 px-4 py-1 rounded-full focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
              />
              <FiSearch className="absolute right-3 top-2 text-gray-300" />
            </div>
            <Link
              to="/bag"
              className="relative text-white hover:text-gray-200 transition-colors duration-200"
              onClick={() => console.log("Clicked to bag")}
            >
              <FiShoppingCart className="h-7 w-7" />

              {/* Number on top-right */}
              {bag.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {bag.length}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-gray-200 transition-colors duration-200"
            >
              {isMenuOpen ? (
                <FiX className="h-6 w-6" />
              ) : (
                <FiMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/20 mt-2">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a
                href="/"
                className="text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              >
                Home
              </a>
              <a
                href="/"
                className="text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              >
                Products
              </a>
              <a
                href="/"
                className="text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              >
                Deals
              </a>
              <a
                href="/"
                className="text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              >
                Support
              </a>
              <div className="relative mt-3 px-3">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full bg-white/10 text-white placeholder-gray-300 px-4 py-1 rounded-full focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
                />
                <FiSearch className="absolute right-6 top-2 text-gray-300" />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
