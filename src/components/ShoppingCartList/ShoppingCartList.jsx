import Counter from "../Counter/Counter";

import { useShoppingCart } from "../../contexts/ShoppingCartContext";

import styles from "./ShoppingCartList.module.css";

export default function ShoppingCartList({ cartProducts }) {
  return (
    <ul className={styles.list}>
      {cartProducts.map((product, i) => (
        <Card product={product} key={product.id} isLast={i === cartProducts.length - 1} />
      ))}
    </ul>
  );
}

function Card({ product, isLast }) {
  const { dispatch } = useShoppingCart();

  return (
    <li className={styles.product}>
      <div className={styles.dividerTop}></div>
      <div className={styles.circle}>
        <img src={product.image} alt={product.name} className={styles.img} />
      </div>
      <div className={styles.wrapper}>
        <div className={styles.name}>{product.name}</div>

        <div className={styles.wrapperBtn}>
          <button
            className={styles.close}
            onClick={() => {
              console.log("click");
              dispatch({ type: "cart/deleteItem", payload: product.id });
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                opacity="0.3"
                d="M1 1L6 6M6 6L11 11M6 6L11 1M6 6L1 11"
                strokeWidth="2"
                strokeLinecap="round"
                stroke="#2C2C2C"
              />
            </svg>
          </button>
        </div>

        <div className={styles.description}>{product.size}</div>

        <div className={styles.counter}>
          <Counter count={product.count} dispatch={dispatch} productId={product.id} />
        </div>

        <div className={styles.price}>€{product.price * product.count}</div>
      </div>

      {isLast && <div className={styles.dividerBottom}></div>}
    </li>
  );
}
