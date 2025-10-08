import { SiGodaddy } from "react-icons/si";
const MobileMenu = ({ isOpen }) => {
  if (!isOpen) return null;

  return (
    <div className="bg-white px-2 pt-2 pb-3 space-y-1 lg:w-[25%] md:w-[50%] w-[75%] h-screen absolute transition-all duration-300 transform ">
      <span className="text-black text-4xl font-bold"><SiGodaddy /></span>
     <div className="w-64">
      <ul>
        <li className="flex items-center justify-between text-lg text-black font-bold py-2 group ">
          <span className="mr-2 hover:bg-gray-300 p-2 rounded">Domains</span>
          <span className="transform transition-transform text-2xl font-bold duration-300 group-hover:translate-x-2">
            &rarr;
          </span>
        </li>
        <li className="flex items-center justify-between text-lg text-black font-bold py-2 group ">
          <span className="mr-2 hover:bg-gray-300 p-2">Websites</span>
          <span className="transform transition-transform text-2xl font-bold duration-300 group-hover:translate-x-2">
            &rarr;
          </span>
        </li>
        <li className="flex items-center justify-between text-lg text-black font-bold py-2 group">
          <span className="mr-2 hover:bg-gray-300 p-2">Hosting</span>
          <span className="transform transition-transform text-2xl font-bold duration-300 group-hover:translate-x-2">
            &rarr;
          </span>
        </li>
        <li className="flex items-center justify-between text-lg text-black font-bold py-2 group ">
          <span className="mr-2 hover:bg-gray-300 p-2">Email</span>
        </li>
        <li className="flex items-center justify-between text-lg text-black font-bold py-2 group ">
          <span className="mr-2 hover:bg-gray-300 p-2">Security</span>
          <span className="transform transition-transform text-2xl font-bold duration-300 group-hover:translate-x-2">
            &rarr;
          </span>
        </li>
        <li className="flex items-center justify-between text-lg text-black font-bold py-2 group ">
          <span className="mr-2 hover:bg-gray-300 p-2">Marketing</span>
          <span className="transform transition-transform text-2xl font-bold duration-300 group-hover:translate-x-2">
            &rarr;
          </span>
        </li>
        <li className="flex items-center justify-between text-black font-bold text-lg py-2 group ">
          <span className="mr-2 hover:bg-gray-300 p-2">GoDaddy Airo®</span>
        </li>
        <li className="flex items-center justify-between text-black font-bold text-lg py-2 group ">
          <span className="mr-2 hover:bg-gray-300 p-2">Pricing</span>
         </li>
      </ul>
    </div>
       
      
    </div>
  );
};

export default MobileMenu;
