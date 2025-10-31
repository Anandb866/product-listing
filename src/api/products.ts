import { filterCategories, getLocalItem, getURL } from "../utils/utils.ts";
import { Product, Product as ProductType } from "../types/product.ts";
import { BASE_URL } from "../global.ts";

export const fetchProducts = async (
  category: string,
  searchQuery: string,
  limit: number,
  skip?: number,
) => {
  try {
    const localProducts = getLocalItem<Product[]>("products", [] as Product[]);
    if (category !== "all" && searchQuery.trim()) {
      const searchURL = BASE_URL + `/products/search?q=${searchQuery}&limit=0`;
      const searchRes = await fetch(searchURL);
      const searchResults = (await searchRes.json()).products;
      const products = filterCategories(searchResults, category);
      const newProducts = filterLocalProducts(
        searchQuery,
        category,
        localProducts,
      );
      return {
        products: [...products, ...newProducts],
        total: products.length + newProducts.length,
      };
    } else {
      const url = getURL(searchQuery, category) + `limit=${limit}&skip=${skip}`;
      const res = await fetch(url);
      const products = await res.json();
      const diff = products.total - (skip ?? 0);
      const filteredLocalProducts = filterLocalProducts(
        searchQuery,
        category,
        localProducts,
      );

      const newTotal = localProducts.length
        ? products.total + filteredLocalProducts.length
        : products.total;
      const newProducts =
        diff < limit
          ? products.products.length
            ? [
                ...products.products,
                ...filteredLocalProducts.slice(
                  0,
                  limit - products.products.length,
                ),
              ]
            : filteredLocalProducts.slice(-diff, limit)
          : products.products;

      return { products: newProducts, total: newTotal };
    }
  } catch (err) {
    console.log(err);
    throw Error((err as Error).message);
  }
};

export const fetchAllProducts = async (
  url: string,
): Promise<{ products: ProductType[]; total: number }> => {
  const res = await fetch(url);
  const data = await res.json();
  return { products: data.products, total: data.total };
};

const filterLocalProducts = (
  search: string,
  category: string,
  products: Product[],
) => {
  let result: Product[] = [];
  if (search.trim() !== "" && category !== "all") {
    result = products.filter((product) => {
      return product.category === category && product.title.includes(search);
    });
  } else if (category && !search.trim()) {
    if (category === "all") {
      result = products;
    } else {
      result = products.filter((product) => {
        return product.category === category;
      });
    }
  } else if (search.trim()) {
    result = products.filter((product) => {
      return product.title.includes(search);
    });
  }
  return result;
};
