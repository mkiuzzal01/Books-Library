import { IoIosHeartEmpty } from "react-icons/io";
import Toast from "../components/Shared/Toast";

const AddToWishList = ({ book }) => {
  const handleAddToWishlist = (book) => {
    const info = book;
    // get data from localStorage 
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const check = wishlist.find((wishlist) => wishlist.id == book.id);
    // check the card already have in wishlist
    if (check) {
      return Toast(
        "warning",
        "Already Exist",
        "The Card Already Exist Wishlist"
      );
      // otherwise add to wishlist
    } else {
      wishlist.push(info);
      Toast("success", "Added", "The Card Added Wishlist");
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }
  };


  };
  return null;
};

export default AddToWishList;
