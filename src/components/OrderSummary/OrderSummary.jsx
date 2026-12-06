import Button from "../Button/Button";

import styles from "./OrderSummary.module.css";

export default function OrderSummary({ cartProducts }) {
  const totalPrice = cartProducts.reduce((sum, product) => sum + product.price * product.count, 0);

  return (
    <div className={styles.order}>
      <h2 className={styles.title}>Order summary</h2>

      <div className={styles.wrapper}>
        <div className={styles.subtotal}>
          <p>Subtotal:</p>
          <p>
            <strong>€{totalPrice}</strong>
          </p>
        </div>

        <div className={styles.shipping}>
          <p>Shipping:</p>
          <p>
            <strong>free shipping</strong>
          </p>
        </div>

        <div className={styles.total}>
          <p>
            <strong>Total:</strong>
          </p>
          <p>
            <strong>€{totalPrice}</strong>
          </p>
        </div>
      </div>

      <Button className={styles.btn}>Checkout</Button>
    </div>
  );
}
