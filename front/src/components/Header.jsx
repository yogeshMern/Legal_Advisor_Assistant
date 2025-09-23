import { Link } from "react-router-dom";
import { AlertCircle, MessageSquare } from "lucide-react";

const Header = () => {
  return (
    <header
      className="bg-gray-900/95 shadow-xl p-6 sticky top-0 z-50 border-b border-gray-800"
      aria-label="Primary navigation"
    >
      <div className="backdrop-blur-md absolute inset-0 -z-10" />
      <nav className="max-w-6xl mx-auto flex justify-between items-center relative z-10">
        <Link
          to="/"
          className="group flex items-center space-x-3"
          aria-label="Home"
        >
          <div className="relative">
            <div className="absolute -inset-2 bg-blue-500/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight relative flex items-center space-x-2">
              <span className="relative z-10 flex items-center text-white">
                <MessageSquare className="w-6 h-6 mr-2 text-blue-400 transition-transform duration-300 group-hover:rotate-12" />
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
                  UAE Legal Advisor
                </span>
              </span>
            </h1>
          </div>
        </Link>

        <ul className="flex items-center space-x-8 sm:space-x-10 text-lg font-medium">
          <li>
            <Link
              to="/report"
              className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 relative group transition-colors duration-300"
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-blue-500/10 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <AlertCircle className="w-5 h-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-active:scale-95" />
              </div>
              <span className="relative hidden sm:inline-block">
                <span className="relative z-10">Report Issue</span>
                <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-gradient-to-r from-blue-400 to-cyan-400 scale-x-0 origin-bottom-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
