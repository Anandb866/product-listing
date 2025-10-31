import ListTableStore from "./ListTableStore";
import { ColumnType } from "../components/tables/ListTable.tsx";
import { BASE_URL } from "../global.ts";

class ProductStore<T extends { id: number }> {
  listTableStore: ListTableStore<T>;
  constructor(columns: ColumnType[]) {
    this.listTableStore = new ListTableStore(
      BASE_URL + "/products",
      columns,
      BASE_URL + "/products/search?q=",
      "products",
    );
  }
}

export default ProductStore;
