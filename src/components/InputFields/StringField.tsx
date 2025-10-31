import withField from "../../hoc/withField.tsx";
import { Input } from "reactstrap";

export interface StringFieldProps {
  label: string;
  value?: string;
  onChange?: () => void;
  required?: boolean;
  name: string;
  index?: number;
  max?: number;
  min?: number;
  disabled?: boolean;
}

const StringFieldInput = ({
  value,
  onChange,
  name,
  disabled,
}: StringFieldProps) => {
  return (
    <Input
      type="text"
      value={value}
      onChange={onChange}
      name={name}
      disabled={disabled}
    />
  );
};

export const StringField = withField<StringFieldProps>(StringFieldInput);
