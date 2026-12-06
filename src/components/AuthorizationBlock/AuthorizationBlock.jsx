import { useNavigate } from "react-router-dom";

import Button from "../Button/Button";

import { useAuth } from "../../contexts/AuthContext";

import styles from "./AuthorizationBlock.module.css";

export default function AuthorizationBlock() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      login(result.user, result.token);
      navigate("/");
    } catch (error) {
      console.error("Login error:", error.message);
      alert(error.message);
    }
  };

  return (
    <div className={styles.block}>
      <h2 className={styles.title}>Welcome back</h2>
      <div className={styles.text}>
        Log in to your account to continue shopping and save your favourites.
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" className={styles.email} name="email" required />
        <input
          type="password"
          placeholder="Password"
          className={styles.password}
          name="password"
          required
        />

        <Button className={styles.btn}>Log in</Button>
      </form>
    </div>
  );
}
