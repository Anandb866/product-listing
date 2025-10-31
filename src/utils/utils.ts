import { Product as ProductType } from "../types/product.ts";
import {
  Cart as CartType,
  Cart,
  CartProduct,
  ProductToDisplay,
} from "../types/cart.ts";
import { BASE_URL } from "../global.ts";

export const intersection = (
  arr1: ProductType[],
  arr2: CartProduct[],
): ProductToDisplay[] => {
  const productIds = arr2.map((cartProduct) => cartProduct.id);
  return arr1.map((product) => {
    return productIds.includes(product.id)
      ? { ...product, added: true }
      : { ...product, added: false };
  });
};

export const filterCategories = (arr: ProductType[], category: string) => {
  if (category === "all") {
    return arr;
  }
  const ans = arr.filter((product) => product.category === category);
  return ans;
};

export const addRatingAndCategory = (
  cartProducts: CartProduct[],
  products: ProductType[],
): ProductToDisplay[] => {
  return cartProducts.reduce((acc: ProductToDisplay[], curr) => {
    products.forEach((product) => {
      if (product.id === curr.id) {
        acc.push({
          ...curr,
          category: product.category,
          rating: product.rating,
          added: true,
        });
      }
    });
    return acc;
  }, []);
};

export const removeFromCart = (id: number, products: CartProduct[]) => {
  return products.filter((product) => !(product.id === id));
};

export const getLocalCart = (): Cart[] => {
  const localCart = localStorage.getItem("carts");
  return localCart ? JSON.parse(localCart) : [];
};

export const isObjectEmpty = (obj: object) => {
  return Object.keys(obj).length === 0;
};

export const getURL = (searchQuery: string, category: string) => {
  const baseURL = BASE_URL + "/products";
  if (category === "all" && !searchQuery.trim()) {
    return baseURL + `?`;
  } else if (searchQuery.trim()) {
    return baseURL + `/search?q=${searchQuery}&`;
  } else {
    return baseURL + `/category/${category}?`;
  }
};

export const getValue = <T extends Record<string, any>>(
  name: string,
  obj: T,
) => {
  const keys = name.split(".");
  let current = obj;
  for (const key of keys) {
    if (!(key in current)) {
      return "-";
    }
    current = current[key];
  }
  return current;
};

export const debounce = <T>(func: (...args: any[]) => T, timeout = 1000) => {
  let timer: number;
  return (...args: any[]) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(this, args);
    }, timeout);
  };
};

export const getUserCart = (carts: CartType[], userId: number) => {
  return carts.find((cart) => {
    return cart.userId === userId;
  });
};

export const getLocalItem = <T>(key: string, defaultValue: T): T => {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : defaultValue;
};

export const getLocalProductsInCart = (
  cartProducts: CartProduct[],
  localProducts: ProductToDisplay[],
) => {
  const ids = cartProducts.map((product) => product.id);

  const localProductsInCart = localProducts.filter((product) => {
    return ids.includes(product.id);
  });

  return localProductsInCart.map((product) => {
    return { ...product, added: true };
  });
};
