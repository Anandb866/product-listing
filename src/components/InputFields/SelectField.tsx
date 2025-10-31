import withField from "../../hoc/withField.tsx";
import { Input } from "reactstrap";

export interface SelectFieldProps {
  label: string;
  onChange?: () => void;
  index?: number;
  required?: boolean;
  disabled?: boolean;
  name: string;
  value?: string;
  options: { label: string; value: string }[];
}

const SelectFieldInput = ({
  value,
  onChange,
  required,
  name,
  options,
  disabled,
}: SelectFieldProps) => {
  return (
    <Input
      type="select"
      onChange={onChange}
      value={value}
      required={required}
      name={name}
      disabled={disabled}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </Input>
  );
};

export const SelectField = withField<SelectFieldProps>(SelectFieldInput);
