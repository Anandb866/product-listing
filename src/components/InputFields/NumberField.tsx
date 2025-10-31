import withField from "../../hoc/withField.tsx";
import { Input } from "reactstrap";

interface NumberFieldProps {
  label: string;
  index?: number;
  value?: number;
  onChange?: () => void;
  required?: boolean;
  name: string;
  max?: number;
  min?: number;
  disabled?: boolean;
}

const NumberFieldInput = ({
  value,
  onChange,
  disabled,
  name,
}: NumberFieldProps) => {
  return (
    <Input
      type="number"
      value={value}
      onChange={onChange}
      name={name}
      disabled={disabled}
    />
  );
};

export const NumberField = withField<NumberFieldProps>(NumberFieldInput);
