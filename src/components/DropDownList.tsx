import { ChangeEvent } from "react";
import "../css/layout.css";

const DropDownList = ({
  list,
  value,
  onChange,
}: {
  list: string[];
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
}) => {
  return (
    <select
      className="select-category"
      value={value}
      onChange={(e) => onChange(e)}
    >
      {list.map((option) => {
        return (
          <option
            key={option}
            value={option}
            disabled={option.toLowerCase().includes("select")}
          >
            {option}
          </option>
        );
      })}
    </select>
  );
};

export default DropDownList;
