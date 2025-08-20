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

  return null;
};

export default Navbar;
