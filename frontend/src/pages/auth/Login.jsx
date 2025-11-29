import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiLogin } from "../../api";
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Alert,
  Divider,
  Link,
  Paper,
  InputAdornment,
  IconButton,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Person,
  Email,
  Lock,
  ArrowBack,
} from "@mui/icons-material";
import "./Login.css";

export default function Login({ setIsLogged }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Completa todos los campos");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await apiLogin(username, password);

      if (res.access) {
        localStorage.setItem("access", res.access);
        localStorage.setItem("refresh", res.refresh);
        if (setIsLogged) {
          setIsLogged(true);
        }
        navigate("/");
      } else {
        setError("Credenciales incorrectas");
      }
    } catch (err) {
      setError(err.detail || err.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <Box className="login-page">
      <Container maxWidth="sm" className="login-container">
        <Paper elevation={24} className="login-paper">
          <Box className="login-content">
            {/* Título */}
            <Typography variant="h4" component="h1" className="login-title">
              Login
            </Typography>

            {/* Formulario */}
            <Box component="form" className="login-form">
              <TextField
                fullWidth
                label="Usuario"
                placeholder="Ingresa tu usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={handleKeyPress}
                margin="normal"
                variant="outlined"
                className="login-input"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person sx={{ color: "rgba(255, 255, 255, 0.7)" }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "white",
                    "& fieldset": {
                      borderColor: "rgba(255, 255, 255, 0.3)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(255, 255, 255, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "rgba(255, 255, 255, 0.8)",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "rgba(255, 255, 255, 0.9)",
                  },
                }}
              />

              <TextField
                fullWidth
                type={showPassword ? "text" : "password"}
                label="Contraseña"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                margin="normal"
                variant="outlined"
                className="login-input"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: "rgba(255, 255, 255, 0.7)" }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        sx={{ color: "rgba(255, 255, 255, 0.7)" }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    color: "white",
                    "& fieldset": {
                      borderColor: "rgba(255, 255, 255, 0.3)",
                    },
                    "&:hover fieldset": {
                      borderColor: "rgba(255, 255, 255, 0.5)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "rgba(255, 255, 255, 0.8)",
                    },
                  },
                  "& .MuiInputLabel-root": {
                    color: "rgba(255, 255, 255, 0.7)",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "rgba(255, 255, 255, 0.9)",
                  },
                }}
              />

              {error && (
                <Alert severity="error" sx={{ mt: 2, mb: 1 }}>
                  {error}
                </Alert>
              )}

              <Button
                fullWidth
                variant="contained"
                onClick={handleLogin}
                disabled={loading}
                className="login-button"
                sx={{
                  mt: 3,
                  mb: 2,
                  py: 1.5,
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  background: "rgba(0, 0, 0, 0.8)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  "&:hover": {
                    background: "rgba(0, 0, 0, 0.9)",
                    border: "1px solid rgba(255, 255, 255, 0.5)",
                    transform: "translateY(-2px)",
                  },
                  "&:disabled": {
                    background: "rgba(0, 0, 0, 0.5)",
                    color: "rgba(255, 255, 255, 0.5)",
                  },
                }}
              >
                {loading ? "Ingresando..." : "Login"}
              </Button>

              <Divider sx={{ my: 3, borderColor: "rgba(255, 255, 255, 0.3)" }}>
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255, 255, 255, 0.7)", px: 2 }}
                >
                  OR
                </Typography>
              </Divider>

              <Box textAlign="center" mt={2}>
                <Link
                  component="button"
                  variant="body2"
                  onClick={() => navigate("/register")}
                  className="signup-link"
                  sx={{
                    color: "white",
                    textDecoration: "none",
                    fontSize: "1rem",
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  Signup Page
                </Link>
              </Box>

              <Button
                fullWidth
                startIcon={<ArrowBack />}
                onClick={() => navigate("/")}
                sx={{
                  mt: 3,
                  color: "rgba(255, 255, 255, 0.7)",
                  "&:hover": {
                    background: "rgba(255, 255, 255, 0.1)",
                    color: "white",
                  },
                }}
              >
                Volver al Inicio
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
