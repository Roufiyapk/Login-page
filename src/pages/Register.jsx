import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles.css";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const emailRegex = /\S+@\S+\.\S+/;
    const passwordRegex = /^(?=.*[!@#$%^&*]).{8,}/;

    if (!form.fullName || !form.email || !form.password || !form.confirmPassword) {
      return "All fields are required";
    }
    if (!emailRegex.test(form.email)) {
      return "Invalid email format";
    }
    if (!passwordRegex.test(form.password)) {
      return "Password must be 8+ chars and include special character";
    }
    if (form.password !== form.confirmPassword) {
      return "Passwords do not match";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      const res = await axios.get("http://localhost:5000/users");
      const users = res.data;

      const exists = users.find((u) => u.email === form.email);
      if (exists) {
        setError("Email already exists");
        return;
      }

      const newUser = {
        id: Date.now(),
        fullName: form.fullName,
        email: form.email,
        password: btoa(form.password),
        createdAt: new Date()
      };

      await axios.post("http://localhost:5000/users", newUser);

      alert("Registration successful!");
      navigate("/");
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Register</h2>

        {error && <p className="error">{error}</p>}

        <input name="fullName" placeholder="Full Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} />

        <button onClick={handleSubmit}>Register</button>

        <p className="link" onClick={() => navigate("/")}>
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}