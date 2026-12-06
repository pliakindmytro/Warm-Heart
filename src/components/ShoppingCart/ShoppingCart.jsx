import ShoppingCartList from "../ShoppingCartList/ShoppingCartList";
import OrderSummary from "../OrderSummary/OrderSummary";
import Loader from "../Loader/Loader";

import useFetchIds from "../../hooks/useFetchIds";

import { useShoppingCart } from "../../contexts/ShoppingCartContext";

import styles from "./ShoppingCart.module.css";
import { useMemo } from "react";

export default function ShoppingCart() {
  const { cart } = useShoppingCart();

  const allIds = cart.map((product) => product.id).join(",");

  const cartIds = useMemo(() => {
    return cart.map((product) => product.id);
  }, [allIds]);

  const [data, loading] = useFetchIds(cartIds);

  const cartProducts = cart.flatMap((cartItem) => {
    const product = data.find((product) => Number(product.id) === Number(cartItem.id));

    if (!product) return [];

    return {
      ...product,
      count: cartItem.count,
    };
  });

  console.log(cartProducts);

  return (
    <div className={styles.cart}>
      <h2 className={styles.title}>Shopping cart</h2>

      <div className={styles.wrapper}>
        {loading && <Loader />}
        {data.length === 0 && <p>Your shopping cart is empty</p>}
        {data && !loading && <ShoppingCartList cartProducts={cartProducts} />}
        <OrderSummary cartProducts={cartProducts} />
      </div>
    </div>
  );
}
