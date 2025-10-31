import React, { useContext } from "react";
import { FormStoreContext } from "../../utils/context.ts";
import { observer } from "mobx-react";
import { Button } from "reactstrap";

export const JsonField = observer(
  <
    P extends {
      name: string;
      value: string;
      label: string;
      index: number;
      onChange?: () => void;
    },
  >({
    name,
    label,
    component,
  }: {
    name: string;
    label: string;
    component: (props: P) => React.JSX.Element;
  }) => {
    const formStore = useContext(FormStoreContext);
    if (!formStore) {
      throw new Error("formstore is not present");
    }
    const values = formStore.getValue(name);
    const addInput = () => {
      formStore.addToArray(name, "");
    };

    const deleteInput = (index: number) => {
      formStore.removeFromArray(name, index);
    };

    return (
      <div>
        {(Array.isArray(values) ? values : []).map((value, index) => {
          return (
            <div
              style={{ display: "flex", gap: "1em", padding: "1em" }}
              key={index}
            >
              {component({
                name: `${name}.${index}`,
                value,
                label,
                index,
                onChange: () => {},
              } as P)}
              <Button
                className="delete"
                key={index + "button"}
                type="button"
                onClick={() => deleteInput(index)}
              >
                delete
              </Button>
            </div>
          );
        })}
        <Button type="button" onClick={addInput}>
          Add
        </Button>
      </div>
    );
  },
);
