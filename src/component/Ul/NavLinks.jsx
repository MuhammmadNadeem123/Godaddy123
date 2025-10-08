// NavLinks.jsx
import { HiChevronDown } from "react-icons/hi";

const NavLinks = () => (
  <div className="hidden md:flex items-center  space-x-6">
    <a href="#" className="text-[14.2px] hover:bg-gray-600 p-2 rounded">
      Contact Us
    </a>
    <a href="#" className="text-[14.2px] hover:bg-gray-600 p-2 rounded">
      Help
    </a>
    <div className="relative group cursor-pointer">
      <button className="flex items-center focus:outline-none text-[14.2px] hover:bg-gray-600 p-2 rounded">
        Sign In <HiChevronDown className="ml-1 h-4 w-4" />
      </button>
      {/* Dropdown menu here if needed */}
    </div>
  </div>
);

export default NavLinks;
