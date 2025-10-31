import FormStore from "../../mobx/FormStore.ts";
import "../../css/form.css";
import Form from "../form/Form.tsx";
import { StringField } from "../InputFields/StringField.tsx";
import { SelectField } from "../InputFields/SelectField.tsx";
import { NumberField } from "../InputFields/NumberField.tsx";
import { RadioField } from "../InputFields/RadioField.tsx";
import { JsonField } from "../InputFields/JsonInput.tsx";
import { BASE_URL } from "../../global.ts";
import { getLocalItem } from "../../utils/utils.ts";
import { Product } from "../../types/product.ts";

const productForm = {
  title: "",
  category: "",
  price: 0,
  discountPercentage: 0,
  tags: [""],
  thumbnail: "",
  rating: 0,
  description: "",
  stock: "",
  dimensions: { width: 0, height: 0 },
};

const addProduct = async (body: object) => {
  const res = await fetch(BASE_URL + "/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  const localProducts = getLocalItem<Product[]>("products", [] as Product[]);
  localStorage.setItem(
    "products",
    JSON.stringify([
      ...localProducts,
      {
        ...data,
        id: data.id + localProducts.length,
        added: false,
        created: true,
      },
    ]),
  );
  return data;
};

const formStore = new FormStore(productForm, addProduct);

const ProductForm = () => {
  const radioOptions = [
    {
      label: "image1",
      value:
        "https://plus.unsplash.com/premium_photo-1738857914575-3d3b2fb7064e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      label: "image2",
      value:
        "https://images.unsplash.com/photo-1739361043380-f75ae825aee0?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  const category = [
    { label: "Select category", value: "" },
    { label: "beauty", value: "beauty" },
    { label: "fragrances", value: "fragrances" },
    { label: "furniture", value: "furniture" },
    { label: "groceries", value: "groceries" },
  ];

  return (
    <Form formStore={formStore}>
      <StringField
        label="Title"
        name="title"
        required={true}
        max={20}
        min={3}
        disabled={formStore.disabled}
      />
      <NumberField
        label="Price"
        name="price"
        min={10}
        max={100}
        required={true}
        disabled={formStore.disabled}
      />
      <NumberField
        label="Discount Percentage"
        name="discountPercentage"
        required={true}
        disabled={formStore.disabled}
      />
      <NumberField
        label="Width"
        required={true}
        min={2}
        max={5}
        name="dimensions.width"
        disabled={formStore.disabled}
      />
      <NumberField
        label="Height"
        name="dimensions.height"
        disabled={formStore.disabled}
      />
      <RadioField
        label="Thumbnail"
        name="thumbnail"
        required={false}
        options={radioOptions}
        disabled={formStore.disabled}
      />
      <SelectField label="Category" name="category" options={category} />
      <NumberField label="Rating" name="rating" disabled={formStore.disabled} />
      <StringField
        label="Description"
        name="description"
        max={20}
        min={3}
        disabled={formStore.disabled}
      />
      <JsonField
        name="tags"
        label="Tags"
        component={(props) => <StringField {...props} />}
      />
    </Form>
  );
};

export default ProductForm;
