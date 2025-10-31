import Thumbnail from "../Thumbnail.tsx";
import "../../css/product.css";
import { useContext, useEffect, useState } from "react";
import Pagination from "../Pagination.tsx";
import { getUserCart, intersection } from "../../utils/utils.ts";
import { fetchProducts } from "../../api/products.ts";
import { ProductToDisplay } from "../../types/cart.ts";
import RemoveFromCart from "../buttons/RemoveFromCart.tsx";
import AddToCart from "../buttons/AddToCart.tsx";
import { AuthContext, CartContext, UserContext } from "../../utils/context.ts";
import { ALLOWED_FOR_CART, PRODUCTS_PER_PAGE } from "../../global.ts";
import { Product as ProductType } from "../../types/product.ts";
import { useAuth } from "../../custom-hooks/useAuth.ts";

export const ProductList = ({
  category,
  searchQuery,
  setTotal,
  skip,
}: {
  category: string;
  searchQuery: string;
  setTotal: (t: number) => void;
  skip: number;
}) => {
  const [products, setProducts] = useState<ProductType[] | null>(null);
  const { token } = useContext(AuthContext);
  const { user } = useContext(UserContext);
  const { carts } = useContext(CartContext);
  const { authenticated, authorized } = useAuth(token ?? "", ALLOWED_FOR_CART);
  const cart = carts && getUserCart(carts, user.id);
  const categoryAndSearch = category !== "all" && searchQuery.trim() !== "";
  useEffect(() => {
    (async function () {
      const { products, total } = await fetchProducts(
        category,
        searchQuery,
        PRODUCTS_PER_PAGE,
        skip,
      );
      setProducts(products);
      setTotal(total);
    })();
    return () => {
      setProducts(null);
    };
  }, [category, searchQuery, skip, setTotal]);

  const cartProducts = (cart && cart.products) ?? [];
  const updatedProducts = products && intersection(products, cartProducts);
  return (
    <>
      {!updatedProducts && <div className="loading">loading...</div>}
      <div className="product-list">
        {updatedProducts && updatedProducts.length === 0 && (
          <div className="no-result">No Results found</div>
        )}
        {updatedProducts &&
          (categoryAndSearch
            ? updatedProducts.slice(skip, skip + PRODUCTS_PER_PAGE)
            : updatedProducts
          ).map((product, index) => {
            return (
              <Product
                key={product.id + `${index}`}
                product={product}
                canSeeCartBtn={!authenticated || !!authorized}
              />
            );
          })}
      </div>
    </>
  );
};

export const DisplayCartProducts = ({
  products,
}: {
  products: ProductToDisplay[];
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const { token } = useContext(AuthContext);
  const { authorized } = useAuth(token ?? "", ALLOWED_FOR_CART);
  const handlePagination = (page: number) => {
    setCurrentPage(page);
  };
  const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
  return (
    <div className="product-list">
      {products
        .slice(start, start + PRODUCTS_PER_PAGE)
        .map((product, index) => {
          return (
            <Product
              key={product.id + `${index}`}
              product={product}
              canSeeCartBtn={!!authorized}
            />
          );
        })}
      {products.length > 0 && (
        <Pagination
          total={products.length}
          handlePagination={handlePagination}
          currentPage={currentPage}
          limit={PRODUCTS_PER_PAGE}
        />
      )}
    </div>
  );
};

export const Product = ({
  product,
  canSeeCartBtn,
}: {
  product: ProductToDisplay;
  canSeeCartBtn?: boolean;
}) => {
  const discountedPrice = +(
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);
  return (
    <div className="product">
      <Thumbnail src={product.thumbnail} alt={product.title} />
      <ProductInfo
        price={product.price}
        discountedPrice={discountedPrice}
        title={product.title}
        description={product?.description ?? ""}
        category={product.category}
        brand={product?.brand ?? ""}
      />
      <div className="vertical-box">
        <div className="rating">
          <h3>&#11088;</h3>
          <h3> {product.rating}</h3>
        </div>
        {canSeeCartBtn &&
          (product.added ? (
            <RemoveFromCart created={product.created} id={product.id} />
          ) : (
            <AddToCart
              localProduct={product.created ? product : undefined}
              product={{
                id: product.id,
                quantity: 1,
              }}
            />
          ))}
      </div>
    </div>
  );
};

const ProductInfo = ({
  title,
  brand,
  price,
  discountedPrice,
  category,
  description,
}: {
  title: string;
  brand: string;
  price: number;
  discountedPrice: number;
  category: string;
  description: string;
}) => {
  return (
    <div className="info-card">
      <h3>{title}</h3>
      {brand && (
        <p>
          <b>Brand: </b>
          {brand}
        </p>
      )}
      <p>
        <b>Price: </b> {discountedPrice} <s>({price})</s>
      </p>
      <p>
        <b>Category: </b> {category}
      </p>
      {description && <p id="description">{description}</p>}
    </div>
  );
};
export default ProductList;
