import { useNavigate } from "react-router-dom";

import Button from "../Button/Button";

import styles from "./RegistrationBlock.module.css";

export default function RegistrationBlock() {
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const data = Object.fromEntries(formData.entries());

    if (data.password !== data.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      console.log("Registration successful:", result);
      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error.message);
      alert(error.message);
    }

    console.log(data);
  };

  return (
    <div className={styles.block}>
      <h2 className={styles.title}>Register now</h2>
      <div className={styles.text}>
        Log in to your account to continue shopping and save your favourites.
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" className={styles.name} name="name" required />
        <input type="email" placeholder="Email" className={styles.email} name="email" required />
        <input
          type="password"
          placeholder="Password"
          className={styles.password}
          name="password"
          minLength={8}
          required
        />
        <input
          type="password"
          placeholder="Confirm password"
          className={styles.password}
          name="confirmPassword"
          minLength={8}
          required
        />

        <Button className={styles.btn}>Register</Button>
      </form>
    </div>
  );
}
