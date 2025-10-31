import FormStore from "../../mobx/FormStore.ts";
import { observer } from "mobx-react";
import React from "react";
import { FormStoreContext } from "../../utils/context.ts";
import { Button } from "reactstrap";
import "../../css/form.css";

const Form = observer(
  <T extends Record<string, any>>({
    formStore,
    children,
    title,
    onSubmit,
    showSaveButton = true,
    showResetButton = true,
  }: {
    formStore: FormStore<T>;
    showSaveButton?: boolean;
    showResetButton?: boolean;
    children: React.JSX.Element[];
    onSubmit?: (data: T) => void;
    title?: string;
  }) => {
    return (
      <div className="form-container">
        {title && <h1>{title}</h1>}
        <FormStoreContext.Provider value={formStore}>
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              formStore.submitForm();
              if (onSubmit) {
                onSubmit(formStore.data);
                formStore.resetForm();
              }
            }}
            onReset={() => formStore.resetForm()}
          >
            {children}
            {showSaveButton && <Button type="submit">Save</Button>}
            {showResetButton && <Button type="reset">Reset</Button>}
          </form>
        </FormStoreContext.Provider>
      </div>
    );
  },
);

export default Form;
