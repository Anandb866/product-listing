import { ComponentType } from "react";
import Field from "../mobx/Field.tsx";

export interface InputFields {
  index?: number;
  required?: boolean;
  max?: number;
  min?: number;
  pattern?: string;
  label: string;
  name: string;
  value?: string | number;
  disabled?: boolean;
  options?: { label: string; value: string }[];
  checked?: boolean;
  onChange?: () => void;
}

export const withField = <P extends InputFields>(
  InputComponent: ComponentType<P>,
) => {
  return (props: P & { label: string }) => {
    return (
      <Field
        index={props.index}
        label={props.label}
        name={props.name}
        required={props.required}
        onChange={props.onChange}
        max={props.max}
        disabled={props.disabled}
        min={props.min}
        options={props.options ?? []}
        checked={props.checked}
        Component={InputComponent}
      />
    );
  };
};

export default withField;
