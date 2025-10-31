import { useContext } from "react";
import { CartContext, UserContext } from "../../utils/context.ts";
import RemoveFromCart from "../buttons/RemoveFromCart.tsx";
import AddToCart from "../buttons/AddToCart.tsx";
import ListTable, { ColumnType } from "../tables/ListTable.tsx";
import ProductStore from "../../mobx/ProductStore.ts";
import { getUserCart } from "../../utils/utils.ts";
import { Cart } from "../../types/cart.ts";

const ProductTable = () => {
  const columns: ColumnType[] = [
    {
      key: "title",
      header: "Title",
    },
    {
      key: "description",
      header: "Description",
    },
    {
      key: "category",
      header: "Category",
    },
    {
      key: "dimensions.width",
      header: "Width",
    },
    {
      key: "price",
      header: "Price",
    },
    {
      key: "brand",
      header: "Brand",
    },
    {
      key: "button",
      header: "Button",
      component: ButtonComponent,
    },
  ];

  const productStore = new ProductStore(columns);

  return <ListTable listTableStore={productStore.listTableStore} />;
};

const ButtonComponent = <P extends { id: number }>(props: P) => {
  const { user } = useContext(UserContext);
  const { carts } = useContext(CartContext);
  const cart = carts ? getUserCart(carts, user.id) : ({} as Cart);
  const cartProducts = (cart && cart.products) ?? [];
  const isInCart = cartProducts.some((product) => {
    return product.id === props.id;
  });
  return isInCart ? (
    <RemoveFromCart id={props.id} />
  ) : (
    <AddToCart product={{ id: props.id, quantity: 1 }} />
  );
};
export default ProductTable;
