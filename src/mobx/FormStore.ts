import { action, makeObservable, observable } from "mobx";

type ErrorType = {
  [key: string]: string;
};

type ValidationRule = {
  required?: boolean;
  min?: number;
  max?: number;
};

type ValidationType = {
  [key: string]: ValidationRule;
};

class FormStore<T extends Record<string, any>> {
  data: T = {} as T;
  initialData: T = {} as T;
  errors: ErrorType = {};
  validationRules: ValidationType = {} as ValidationType;
  isSubmitted: boolean = false;
  disabled: boolean = false;
  customSubmit?: (data: T) => void;
  constructor(initialData: T, customSubmit?: (data: T) => void) {
    this.data = initialData;
    this.initialData = JSON.parse(JSON.stringify(initialData));
    if (customSubmit) this.customSubmit = customSubmit;
    makeObservable(this, {
      data: observable,
      errors: observable,
      validationRules: observable,
      disabled: observable,
      isSubmitted: observable,
      setValue: action,
      setValidationRules: action,
      validateForm: action,
      submitForm: action,
      resetForm: action,
      addToArray: action,
      removeFromArray: action,
    });
  }

  getValue(name: string) {
    const keys = name.split(".");
    let current = this.data;

    for (const key of keys) {
      if (!(key in current)) {
        throw new Error(`${key} is not a valid key`);
      }
      current = current[key];
    }
    return current;
  }

  hasKey(name: string) {
    const keys = name.split(".");
    let current = this.data;

    for (const key of keys) {
      if (!(key in current)) {
        return false;
      }
      current = current[key];
    }
    return true;
  }

  setValue(name: string, value: unknown) {
    const keys = name.split(".");
    let current = this.data;
    for (let i = 0; i < keys.length; i++) {
      if (!(keys[i] in current)) {
        throw new Error(`${keys[i]} does not exist in object`);
      }
      if (i === keys.length - 1) {
        (current[keys[i]] as unknown) = value;
      } else {
        current = current[keys[i]];
      }
    }
  }

  addToArray(name: string, value: unknown) {
    if (Array.isArray(this.data[name])) {
      this.data[name].push(value);
    }
  }

  removeFromArray(name: string, index: number) {
    if (Array.isArray(this.data[name])) {
      this.data[name].splice(index, 1);
    }
  }

  setValidationRules(
    name: string,
    required?: boolean,
    min?: number,
    max?: number,
  ) {
    this.validationRules[name] = {
      required,
      min,
      max,
    };
  }

  validateForm(): boolean {
    let hasError = false;
    Object.keys(this.validationRules).forEach((field) => {
      const rules = this.validationRules[field];
      const keys = field.split(".");
      const key = keys[keys.length - 1];
      const value = this.getValue(field) as unknown;
      if (rules?.required && !value) {
        this.errors[field] = `${key} is required`;
        hasError = true;
      } else if (
        rules?.min &&
        ((typeof value === "string" && value.length < rules.min) ||
          (typeof value === "number" && value < rules.min))
      ) {
        this.errors[field] =
          typeof value === "string"
            ? `${key} should have at least ${rules.min} characters`
            : `${key} can not be less than ${rules.min}`;
        hasError = true;
      } else if (
        rules?.max &&
        ((typeof value === "string" && value.length > rules.max) ||
          (typeof value === "number" && value > rules.max))
      ) {
        this.errors[field] =
          typeof value === "string"
            ? `${key} should have at most ${rules.max} characters`
            : `${key} can not be greater than ${rules.max}`;
        hasError = true;
      } else {
        this.errors[field] = "";
      }
    });
    return hasError;
  }

  submitForm() {
    const hasError = this.validateForm();
    if (!hasError) {
      this.isSubmitted = true;
      this.disabled = true;
      if (this.customSubmit) this.customSubmit(this.data);
      console.log("Form submitted successfully!", this.data);
    } else {
      console.log("Form submission failed due to validation errors.");
    }
  }

  resetForm() {
    this.errors = {};
    this.isSubmitted = false;
    this.data = JSON.parse(JSON.stringify(this.initialData));
    this.disabled = false;
  }
}

export default FormStore;
