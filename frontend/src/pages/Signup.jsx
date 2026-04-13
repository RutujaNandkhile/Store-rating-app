import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const register = async () => {
    try {
      const res = await API.post("/auth/register", form);
      alert(res.data.msg);
      navigate("/");
    } catch (err) {
      if (err.response) {
        alert(err.response.data.msg);
      } else {
        alert("Server not running ❌");
      }
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1 className="logo">Instagram</h1>
        <p className="subtitle">Sign up to see ratings & reviews</p>

        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Address"
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button onClick={register}>Sign Up</button>

        <div className="divider">OR</div>

        <div className="login-link">
          Already have an account?{" "}
          <span onClick={() => navigate("/")}>Log in</span>
        </div>
      </div>
    </div>
  );
}