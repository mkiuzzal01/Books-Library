import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "../Shared/Loading";
import Empty from "../Shared/Empty";

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(false);

  const getData = () => {
    setLoading(true);
    const books = localStorage.getItem("wishlist");
    const items = JSON.parse(books);

    const item = items.find((itm) => itm.id == id);
    setBook(item || null);
    setLoading(false);
  };

  useEffect(() => {
    getData();
  }, [id]);

  // console.log(book);
  if (loading) return <Loading></Loading>;
  if (!book) return <Empty></Empty>;


  return null;
};

export default BookDetails;
