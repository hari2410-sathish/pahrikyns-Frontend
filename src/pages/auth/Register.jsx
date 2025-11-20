// src/pages/Register.jsx — FIXED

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
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

// 🔥 FIXED IMPORTS
import { useNotifications } from "../../contexts/NotificationContext";

import { useNavigate } from "react-router-dom";

export default function Register() {
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const { notify } = useNotifications();
  const nav = useNavigate();

  function updateField(key, val) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.password) {
      notify("Please fill all fields", "error");
      return;
    }

    notify("Account created successfully!", "success");
    nav("/login");
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 2, md: 4 },
        background: "linear-gradient(135deg, #191445 0%, #5a1fdc 45%, #f441c8 100%)",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 1200,
          display: "flex",
          justifyContent: "space-between",
          gap: { xs: 4, md: 6 },
        }}
      >
        {/* Illustration */}
        <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/register-account-10238490-8297110.png"
            style={{ width: "100%", maxWidth: "520px" }}
          />
        </Box>

        {/* Form Card */}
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
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
            Create Account
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              label="Full Name"
              fullWidth
              sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: 999 } }}
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutlineIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Email"
              sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: 999 } }}
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MailOutlineIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Phone"
              sx={{ mb: 2.5, "& .MuiOutlinedInput-root": { borderRadius: 999 } }}
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneIphoneIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              label="Password"
              type={showPass ? "text" : "password"}
              sx={{ mb: 3.5, "& .MuiOutlinedInput-root": { borderRadius: 999 } }}
              value={form.password}
              onChange={(e) => updateField("password", e.target.value)}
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
                py: 1.2,
                borderRadius: 999,
                fontWeight: 700,
                textTransform: "none",
                background:
                  "linear-gradient(90deg, #f441c8 0%, #9b4dff 40%, #2563eb 100%)",
                color: "#fff",
              }}
            >
              Register
            </Button>
          </form>

          <Typography sx={{ mt: 3, textAlign: "center", fontSize: 14 }}>
            Already have an account?{" "}
            <span
              style={{ color: "#2563eb", fontWeight: 600, cursor: "pointer" }}
              onClick={() => nav("/login")}
            >
              Login
            </span>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
