import { ChangeEvent } from "react";

const DynamicDropdown = ({
  list,
  value,
  onChange,
}: {
  list: {
    value: string | number;
    name: string;
  }[];
  value: string | number;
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
          <option key={option.value} value={option.value}>
            {option.name}
          </option>
        );
      })}
    </select>
  );
};

export default DynamicDropdown;
