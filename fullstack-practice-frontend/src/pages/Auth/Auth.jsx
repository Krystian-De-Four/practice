import "./Auth.css";
import { useState } from "react";
import axios from "axios";

import { useUser } from "../../contexts/UserContext";

const url = "http://127.0.0.1:8001/auth";

export default function Auth() {
  return (
    <div className="auth-container">
      <section className="auth-col">
        <LoginForm />
      </section>
      <section className="auth-col">
        <RegisterForm />
      </section>
    </div>
  );
}

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useUser();

  function handleSubmit(event) {
    event.preventDefault();

    // reset error
    setError("");

    let endpoint = `${url}/login`;

    axios
      .post(endpoint, {
        email,
        password,
      })
      .then((res) => {
        login(res.data);
      })
      .catch((err) => {
        setError(err?.response?.data?.detail || "Unknown Error");
      });
  }

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Login</h2>
      <label for="login-email">Email:</label>
      <input
        id="login-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label for="login-password">Password:</label>
      <input
        id="login-password"
        type="password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Log In</button>
      {error ? <p className="error-text">{error}</p> : null}
    </form>
  );
}

function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accType, setAccType] = useState("buyer");
  const [error, setError] = useState("");

  const { login } = useUser();

  function handleSubmit(event) {
    event.preventDefault();

    // reset error
    setError("");

    let endpoint = `${url}/register`;

    axios
      .post(endpoint, {
        email,
        password,
        account_type: accType,
      })
      .then((res) => {
        login(res.data);
      })
      .catch((err) => {
        setError(err?.response?.data?.detail || "Unknown Error");
      });
  }

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2>Register</h2>

      <label for="register-email">Email:</label>
      <input
        id="register-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label for="register-password">Password:</label>
      <input
        id="register-password"
        type="password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <div className="acc-type-selector">
        <label>
          <input
            type="radio"
            name="acc-type"
            value="buyer"
            checked={accType == "buyer"}
            onChange={(e) => setAccType(e.target.value)}
          />
          Buyer
        </label>

        <label>
          <input
            type="radio"
            name="acc-type"
            value="seller"
            checked={accType == "seller"}
            onChange={(e) => setAccType(e.target.value)}
          />
          Seller
        </label>
      </div>

      <button type="submit">Make Account</button>
      {error ? <p className="error-text">{error}</p> : null}
    </form>
  );
}
