import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";   // ✅ Link import
import { TextField, Button, Box } from "@mui/material";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const data = await login({ email, password });
      if (data.user.role === "sales") navigate("/sales");
      else if (data.user.role === "delivery") navigate("/delivery");
      else navigate("/admin");
    } catch (err) {
      alert("Login failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <h2>Login</h2>
      <TextField
        label="Email"
        fullWidth
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        sx={{ mb: 2 }}
      />
      <TextField
        label="Password"
        type="password"
        fullWidth
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Button variant="contained" onClick={handleLogin}>
        Login
      </Button>

      {/* ✅ Correct register link */}
      <Box sx={{ mt: 2 }}>
        <p>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </Box>
    </Box>
  );
}
