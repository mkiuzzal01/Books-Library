import { useQueries } from "@tanstack/react-query";
import axios from "axios";
import React, { useState } from "react";
import Book_Card from "../Shared/Book_Card";
import Loading from "../Shared/Loading";
import Empty from "../Shared/Empty";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";

const Books = () => {
  const [search, setSearch] = useState("");
  const [select, setSelect] = useState("");
  const [page, setPage] = useState(1);

  // console.log(select);

  // get books data from api use by the useQueries
  const [items,forFilter] = useQueries({
    queries: [
      //this is for cards
      {
        queryKey: ["books", search, select, page],
        queryFn: async () => {
          const { data } = await axios.get(
            `https://gutendex.com/books?page=${page}&search=${search}&topic=${select}`
          );
          return data.results;
        },
        enabled: !!search || !!select || !!page,
      },
      // this is for filtering
      {
        queryKey: ["forFilter"],
        queryFn: async () => {
          const { data } = await axios.get("https://gutendex.com/books");
          return data.results;
        },
      }
    ],
  });

 
  //for filtering
  const filtering = forFilter.data || [];
  const books = items.data || [];


  return null;
};

export default Books;
