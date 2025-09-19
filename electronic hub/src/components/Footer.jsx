import { FiFacebook, FiTwitter, FiInstagram, FiYoutube } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              ElectroHub
            </h3>
            <p className="text-sm">
              Your one-stop destination for all electronics needs. Quality
              products, exceptional service, and innovative solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/about"
                  className="hover:text-white transition-colors duration-200"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  className="hover:text-white transition-colors duration-200"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="/deals"
                  className="hover:text-white transition-colors duration-200"
                >
                  Special Deals
                </a>
              </li>
              <li>
                <a
                  href="/support"
                  className="hover:text-white transition-colors duration-200"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">
              Contact Us
            </h4>
            <ul className="space-y-2">
              <li>1234 Electronics Street</li>
              <li>Tech City, TC 12345</li>
              <li>Phone: (123) 456-7890</li>
              <li>Email: info@electrohub.com</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-4">
              Newsletter
            </h4>
            <p className="text-sm mb-4">
              Subscribe to get special offers and updates.
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-purple-500"
              />
              <button className="w-full bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 transition-colors duration-200">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex justify-between items-center flex-col sm:flex-row">
            <div className="flex space-x-6 mb-4 sm:mb-0">
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                <FiFacebook className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                <FiTwitter className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                <FiInstagram className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                <FiYoutube className="h-6 w-6" />
              </a>
            </div>
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} ElectroHub. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
