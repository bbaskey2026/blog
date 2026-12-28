import React, { useState, useContext, useEffect } from "react";
import api, { apiUrl } from "../utils/api.js";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FcGoogle } from "react-icons/fc";
import './Login.css';

const Login = () => {
  const { login, user } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
 

  useEffect(() => {
    if (user) {
      const redirectPath = location.state?.from || '/';
      navigate(redirectPath, { replace: true });
    }
  }, [user, navigate, location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/api/auth/login", {
        email, 
        password,
        
      });
      login(res.data);
      const from = location.state?.from;
      navigate(from || '/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // Redirect to backend Google OAuth route
    window.location.href = apiUrl("/api/auth/google");
  };

  return (
    <div className="auth-container">
      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-heading">
          <h2 className="auth-title" id="login-title">Login</h2>
        </div>

        {error && <div className="auth-error" role="alert">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="auth-field">
            Email address
            <input
              className="auth-input"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </label>
          <label className="auth-field">
            Password
            <input
              className="auth-input"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </label>
          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="auth-divider"><span>or continue with</span></div>

        <button className="auth-google" type="button" onClick={handleGoogleLogin}>
          <FcGoogle size={20} /> Continue with Google
        </button>

        <p className="auth-footer">
          Don't have an account?
          <button className="auth-link" type="button" onClick={() => navigate('/select-interested-topics')}>
            Sign up
          </button>
        </p>
      </section>
    </div>
  );
};

export default Login;
