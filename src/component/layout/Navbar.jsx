import React, { useState } from "react";
import Logo from "../Ul/Logo";
import HamburgerMenu from "../Ul/HamburgerMenu";
import NavLinks from "../Ul/NavLinks";
import CartIcon from "../Ul/CartIcon";
import MobileMenu from "../Ul/MobileMenu";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen((prev) => !prev);

    return (
        <nav className="bg-[#2B2B2B] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-14">
                    <div className="flex items-center">
                        <HamburgerMenu isOpen={menuOpen} toggleMenu={toggleMenu} />
                        <div className="ml-3">
                            <Logo />
                        </div>
                    </div>
                    <div className="flex">
                        <NavLinks />
                        <CartIcon />
                    </div>
                </div>
            </div>
            <MobileMenu isOpen={menuOpen} />
        </nav>
    );
};

export default Navbar;
