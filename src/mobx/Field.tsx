import FormStore from "./FormStore.ts";
import { ChangeEvent, ComponentType, useContext } from "react";
import { FormStoreContext } from "../utils/context.ts";
import { observer } from "mobx-react";
import "../css/form.css";

export interface FieldProps<T extends Record<string, never>, P> {
  index?: number;
  name: string;
  label: string;
  store?: FormStore<T>;
  required?: boolean;
  max?: number;
  min?: number;
  disabled?: boolean;
  Component: ComponentType<P>;
  options?: { label: string; value: string }[];
  checked?: boolean;
  onChange?: () => void;
}

const Field = observer(
  <T extends Record<string, never>, P>({
    name,
    index,
    label,
    store,
    required = false,
    max,
    min,
    options,
    onChange,
    Component,
    checked,
  }: FieldProps<T, P>) => {
    const formStoreContext = useContext(FormStoreContext);
    const formStore = formStoreContext || store;
    if (!formStore) {
      throw new Error("formstore not present");
    }
    let value = formStore.getValue(name);
    if (Array.isArray(value) && index !== undefined) {
      value = value[index];
    }
    const error = formStore.errors[name as string];
    const disabled = formStore.disabled;
    formStore.setValidationRules(name, required, min, max);

    const handleChange = (newValue: unknown) => {
      if (typeof value === "number") {
        formStore.setValue(name, Number(newValue));
      } else {
        formStore.setValue(name, newValue);
      }
      if (onChange) {
        onChange();
      }
    };

    const componentProps = {
      value,
      required,
      name: name as string,
      disabled,
      checked,
      max,
      min,
      options,
    } as P;
    return (
      <div className="input-box">
        <label className="label">
          {label} {required && <span className="required">*</span>}
        </label>
        <Component
          {...componentProps}
          onChange={(
            e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>,
          ) => {
            handleChange(e.target.value);
          }}
        />
        {error && <span style={{ color: "red" }}>{error}</span>}
      </div>
    );
  },
);

export default Field;
