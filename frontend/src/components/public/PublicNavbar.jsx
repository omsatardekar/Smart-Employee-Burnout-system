import { Link } from 'react-router-dom';

const PublicNavbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-sm">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-2xl font-extrabold text-blue-600 tracking-wide hover:opacity-80 transition"
        >
          Smart Workforce
        </Link>

        <div className="hidden md:flex items-center space-x-8 text-base font-medium">
          <Link to="/features" className="hover:text-blue-600">
            Features
          </Link>

          <Link to="/about" className="hover:text-blue-600">
            About
          </Link>

          <Link to="/contact" className="hover:text-blue-600">
            Contact
          </Link>

          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavbar;
