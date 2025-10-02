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

  return null;
};

export default Books;
