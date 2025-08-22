import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { HiMenuAlt1 } from "react-icons/hi";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    //handle the small menubar for largest device;
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
  }, []);

  //For Navigation Path
  const navLink = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "text-red-700" : "")}
        >
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/Wishlist"
          className={({ isActive }) => (isActive ? "text-red-700" : "")}
        >
          Wishlist
        </NavLink>
      </li>
    </>
  );
  return (
    <div>
      <div className="flex  items-center justify-between p-3  bg-[#D8D2C2] text-black">
        {/* Logo Section */}
        <div className="lg:w-1/4 flex gap-2 items-center">
          <div onClick={() => setOpen(!isOpen)} className="block lg:hidden">
            {isOpen ? <RxCross2></RxCross2> : <HiMenuAlt1></HiMenuAlt1>}
          </div>
          <h1 className="text-md lg:text-xl font-bold">Books Library</h1>
        </div>

        {/* this navbar for lg */}
        <div className="lg:w-1/2 hidden lg:block">
          <ul className="justify-center list-none flex space-x-2">{navLink}</ul>
        </div>
        <div className="lg:w-1/4 text-sm md:text-lg flex flex-col items-end">
          <p>mkiuzzal007info@gmail.com</p>
          <p>+8801609105796</p>
        </div>
      </div>


      </div>
    </div>
  );
};

export default Navbar;
