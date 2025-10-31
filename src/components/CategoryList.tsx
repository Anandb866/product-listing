import { ChangeEvent } from "react";
import DropDownList from "./DropDownList.tsx";

const CategoryList = ({
  categories,
  category,
  setCategory,
}: {
  categories: string[];
  category: string;
  setCategory: (c: string) => void;
}) => {
  const onChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setCategory(e.target.value);
  };
  return (
    <>
      <DropDownList list={categories} value={category} onChange={onChange} />
    </>
  );
};

export default CategoryList;
