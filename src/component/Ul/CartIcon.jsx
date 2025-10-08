import { HiOutlineShoppingCart } from "react-icons/hi";

const CartIcon = () => (
  <button
    aria-label="Cart"
    className="relative focus:outline-none hover:text-gray-400 ml-4 cursor-pointer"
  >
    <HiOutlineShoppingCart className="h-6 w-6" />
    <span className="absolute -top-2 -right-2 bg-cyan-500 text-black rounded-full text-xs font-semibold w-5 h-5 flex items-center justify-center">
      0
    </span>
  </button>
);

export default CartIcon;
