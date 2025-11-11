import { useState } from "react";
import Empty from "../Shared/Empty";
import WishListedCard from "../Shared/WishListed_Card";
import Toast from "../Shared/Toast";

const Wishlist = () => {
  const books = localStorage.getItem("wishlist");
  // get books from  localStorage 
  const [wishListed, setWishListed] = useState(JSON.parse(books) || []);

  //for remove the book card in from wishlist
  const handleRemove = (id) => {
    const items = wishListed.filter((book) => book.id !== id);

    localStorage.setItem("wishlist", JSON.stringify(items));
    Toast("warning",'Removed',"the card removed from wishlist");
    setWishListed(items);
  };


  return (

  return null;
};

export default Wishlist;
