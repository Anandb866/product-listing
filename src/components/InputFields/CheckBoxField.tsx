import withField from "../../hoc/withField.tsx";
import { Input } from "reactstrap";

interface CheckBoxFieldProps {
  // value: boolean;
  index?: number;
  label: string;
  onChange?: () => void;
  required?: boolean;
  name: string;
  checked?: boolean;
  disabled?: boolean;
}

const CheckBoxFieldInput = ({
  onChange,
  name,
  checked,
  disabled,
}: CheckBoxFieldProps) => {
  return (
    <Input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      name={name}
      disabled={disabled}
    />
  );
};

export const CheckBoxField = withField<CheckBoxFieldProps>(CheckBoxFieldInput);
