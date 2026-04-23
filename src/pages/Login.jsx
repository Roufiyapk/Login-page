import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import "../styles.css";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("All fields required");
      return;
    }

    try {
      const res = await axios.get("http://localhost:5000/users");
      const users = res.data;

      const user = users.find(
        (u) =>
          u.email === form.email &&
          u.password === btoa(form.password)
      );

      if (!user) {
        setError("Invalid email or password");
        return;
      }

      login(user);
      navigate("/dashboard");
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />

        <button onClick={handleSubmit}>Login</button>

        <p className="link" onClick={() => navigate("/register")}>
          Create account
        </p>
      </div>
    </div>
  );
}