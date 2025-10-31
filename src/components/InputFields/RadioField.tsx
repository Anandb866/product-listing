import withField from "../../hoc/withField.tsx";
import { Input } from "reactstrap";

interface RadioFieldProps {
  label: string;
  index?: number;
  onChange?: () => void;
  required?: boolean;
  disabled?: boolean;
  name: string;
  options: { label: string; value: string }[];
}

const RadioFieldInput = ({
  onChange,
  name,
  options = [],
  disabled,
}: RadioFieldProps) => {
  return (
    <div className="radio">
      {options.map((option) => (
        <label key={option.value}>
          <Input
            type="radio"
            value={option.value}
            onChange={onChange}
            name={name}
            disabled={disabled}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
};

export const RadioField = withField<RadioFieldProps>(RadioFieldInput);
