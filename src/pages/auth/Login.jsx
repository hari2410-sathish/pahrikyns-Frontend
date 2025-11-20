// src/pages/Login.jsx — V3 Modern Gradient Premium FIXED

import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
} from "@mui/material";

import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

// 🔥 FIXED IMPORTS
import { useNotifications } from "../../contexts/NotificationContext";

import { useNavigate } from "react-router-dom";

export default function Login() {
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { notify } = useNotifications(); // FIXED
  const nav = useNavigate(); // FIXED

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      notify("Please fill in both fields", "error");
      return;
    }

    // Replace with backend
    notify("Login successful!", "success");
    nav("/dashboard");
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 2, md: 4 },
        py: { xs: 4, md: 0 },
        background: "linear-gradient(135deg, #191445 0%, #5a1fdc 45%, #f441c8 100%)",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 1200,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: { xs: 4, md: 6 },
        }}
      >
        {/* Illustration */}
        <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/login-authentication-security-password-10238492-8297111.png"
            style={{ width: "100%", maxWidth: "520px" }}
          />
        </Box>

        {/* Login Card */}
        <Paper
          elevation={16}
          sx={{
            flex: 0.9,
            maxWidth: 460,
            borderRadius: 6,
            p: { xs: 3, md: 4 },
            background: "linear-gradient(135deg, #ffffff 0%, #f9f4ff 40%, #fdfbff 100%)",
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1.5 }}>
            Welcome Back
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              label="Email"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: 999 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MailOutlineIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="Password"
              type={showPass ? "text" : "password"}
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ mb: 3.5, "& .MuiOutlinedInput-root": { borderRadius: 999 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPass(!showPass)}>
                      {showPass ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              fullWidth
              sx={{
                mt: 1,
                py: 1.2,
                borderRadius: 999,
                fontWeight: 700,
                textTransform: "none",
                background:
                  "linear-gradient(90deg, #f441c8 0%, #9b4dff 40%, #2563eb 100%)",
                color: "#fff",
              }}
            >
              Login
            </Button>
          </form>

          <Typography sx={{ mt: 3, textAlign: "center", fontSize: 14 }}>
            Don’t have an account?{" "}
            <span
              style={{ color: "#2563eb", fontWeight: 600, cursor: "pointer" }}
              onClick={() => nav("/register")}
            >
              Register
            </span>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
