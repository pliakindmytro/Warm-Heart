import { useState } from "react";
import { useParams } from "react-router-dom";

import Button from "../Button/Button";
import Counter from "../Counter/Counter";

import { useShoppingCart } from "../../contexts/ShoppingCartContext";

import styles from "./AddToCart.module.css";

export default function AddToCart() {
  const { id } = useParams();
  const { dispatch } = useShoppingCart();

  const [count, setCount] = useState(1);

  return (
    <div className={styles.wrapper}>
      <Counter count={count} setCount={setCount} />
      <Button
        style={{ backgroundColor: "var(--black)", color: "var(--white)" }}
        className={styles.btn}
        onClick={() => dispatch({ type: "cart/addItem", payload: { id: Number(id), count } })}
      >
        Add to Cart
      </Button>
    </div>
  );
}
