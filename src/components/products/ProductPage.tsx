import React, { useContext, useEffect, useState } from "react";
import "../../css/layout.css";
import { useFetch } from "../../custom-hooks/useFetch.ts";
import Search from "../Search.tsx";
import CategoryList from "../CategoryList.tsx";
import { BASE_URL, PRODUCTS_PER_PAGE } from "../../global.ts";
import { ProductList } from "./ProductList.tsx";
import { fetchCategories } from "../../api/categories.ts";
import Pagination from "../Pagination.tsx";
import { debounce } from "../../utils/utils.ts";
import Login from "../buttons/Login.tsx";
import Logout from "../buttons/Logout.tsx";
import { AuthContext } from "../../utils/context.ts";
import { useAuth } from "../../custom-hooks/useAuth.ts";

const ProductPage = ({
  children,
}: {
  children?: React.JSX.Element[] | React.JSX.Element;
}) => {
  const { data, error } = useFetch(
    fetchCategories,
    BASE_URL + "/products/category-list",
  );
  const { token } = useContext(AuthContext);
  const { loading, authenticated } = useAuth(token ?? "");

  const [category, setCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  useEffect(() => {
    setCurrentPage(1);
  }, [category, searchQuery]);
  const skip = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const categories = error
    ? [error.message]
    : data && ["Select category", "all", ...data];

  const handlePagination = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="main-container">
      <div className="search-bar">
        <Search
          searchQuery={searchQuery}
          setSearchQuery={debounce(setSearchQuery)}
        />
        <CategoryList
          categories={categories ? categories : ["loading..."]}
          category={category}
          setCategory={setCategory}
        />
        {children}
        {!loading && (authenticated ? <Logout /> : <Login />)}
      </div>
      <div className="outlet">
        <ProductList
          category={category}
          searchQuery={searchQuery}
          setTotal={setTotal}
          skip={skip}
        />
      </div>
      {total !== 0 && (
        <Pagination
          total={total}
          limit={PRODUCTS_PER_PAGE}
          currentPage={currentPage}
          handlePagination={handlePagination}
        />
      )}
    </div>
  );
};

export default ProductPage;
