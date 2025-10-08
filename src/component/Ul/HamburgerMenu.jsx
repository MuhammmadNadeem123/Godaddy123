// HamburgerMenu.jsx
import { HiOutlineX } from "react-icons/hi";
import { RxHamburgerMenu } from "react-icons/rx";
const HamburgerMenu = ({ isOpen, toggleMenu }) => (
  <button
    onClick={toggleMenu}
    className="inline-flex items-center justify-center p-2
    rounded-md text-white hover:text-gray-300 cursor-pointer"
    aria-label="Toggle menu"
  >
    {isOpen ? <HiOutlineX className="h-10 w-7" /> : <RxHamburgerMenu className="h-8 w-7" />}
  </button>
);

export default HamburgerMenu;
