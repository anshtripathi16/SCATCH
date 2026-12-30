import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import {
  User,
  Mail,
  Lock,
  Sparkles,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  Circle,
} from "lucide-react";
import {
  Auth3DBackground,
  AuthBrandVisual,
  useTilt3D,
} from "../components/Auth3DScene";
import {
  getPasswordChecks,
  validatePassword,
  isValidEmail,
} from "../utils/passwordValidation";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const { cardStyle, handleMouseMove, handleMouseLeave } = useTilt3D(5);

  const checks = getPasswordChecks(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      await register(name.trim(), email.trim().toLowerCase(), password);
      navigate("/");
    } catch (err) {
      setError(err.message || "Registration failed.");
    }
  };

  return (
    <div className="scatch-auth-screen">
      <Auth3DBackground />

      <div className="scatch-auth-topbar">
        <Link to="/" className="auth-back-link">
          <ArrowLeft size={16} />
          <span>Back to SCATCH</span>
        </Link>
      </div>

      <div className="scatch-auth-grid">
        <AuthBrandVisual />

        <div
          className="auth-card-3d"
          style={cardStyle}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="auth-card-glare" />

          <div className="auth-header">
            <div className="auth-logo-box">
              <Sparkles size={26} color="#ffffff" />
            </div>
            <h2>Create SCATCH Account</h2>
            <p>Join SCATCH for ₹500 off with code SCATCH500</p>
          </div>

          {error && <div className="auth-error-box">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="form-group">
              <label htmlFor="register-name">Full Name</label>
              <div className="input-icon-wrapper">
                <User size={18} className="field-icon" />
                <input
                  id="register-name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="register-email">Email Address</label>
              <div className="input-icon-wrapper">
                <Mail size={18} className="field-icon" />
                <input
                  id="register-email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="register-password">Password</label>
              <div className="input-icon-wrapper">
                <Lock size={18} className="field-icon" />
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <ul className="password-rules-list">
              {checks.map((rule) => (
                <li
                  key={rule.id}
                  className={rule.passed ? "rule-pass" : "rule-pending"}
                >
                  {rule.passed ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <Circle size={14} />
                  )}
                  <span>{rule.label}</span>
                </li>
              ))}
            </ul>

            <div className="form-group">
              <label htmlFor="register-confirm-password">Confirm Password</label>
              <div className="input-icon-wrapper">
                <Lock size={18} className="field-icon" />
                <input
                  id="register-confirm-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="auth-submit-btn shimmer-btn"
              disabled={loading}
            >
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            </button>
          </form>

          <div className="auth-footer-link">
            <span>Already have an account?</span>{" "}
            <Link to="/login" className="highlight-link">
              Sign in here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
