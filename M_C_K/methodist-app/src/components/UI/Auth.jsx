import { useState, useCallback } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaSpinner, FaEye, FaEyeSlash } from "react-icons/fa";
import {
  auth,
  googleProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "../../firebase";

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validatePassword = (password) => password.length >= 6;

const getErrorMessage = (code) => {
  const messages = {
    "auth/email-already-in-use": "This email is already registered",
    "auth/invalid-email": "Invalid email address",
    "auth/weak-password": "Password should be at least 6 characters",
    "auth/user-not-found": "No account found with this email",
    "auth/wrong-password": "Incorrect password",
    "auth/popup-closed-by-user": "Sign-in popup was closed",
    "auth/network-request-failed": "Network error. Please check your connection",
    "auth/too-many-requests": "Too many attempts. Please try again later",
    "auth/invalid-credential": "Invalid email or password",
  };
  return messages[code] || "An error occurred. Please try again";
};

function Spinner({ className = "" }) {
  return <FaSpinner className={`spinner ${className}`} />;
}

function InputField({
  name,
  type = "text",
  label,
  value,
  onChange,
  error,
  disabled,
  required,
  autoComplete,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="input-group">
      <div className="input-wrapper">
        <input
          id={name}
          name={name}
          type={inputType}
          placeholder=" "
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          autoComplete={autoComplete || (isPassword ? "current-password" : "off")}
          className={error ? "error" : ""}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          {...props}
        />
        <label htmlFor={name}>{label}</label>
        {isPassword && (
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            tabIndex={0}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>
      {error && (
        <span id={`${name}-error`} className="error-text" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

function OverlayPanel({ isSignUp, onToggle }) {
  return (
    <div className="overlay-container">
      <div className="overlay">
        <div className="panel left-panel">
          <h2>{isSignUp ? "Welcome Back" : "Hello, Friend"}</h2>
          <p>{isSignUp ? "Access your Methodist community" : "Enter your details to join our community"}</p>
          <button onClick={() => onToggle(false)} className="overlay-btn">
            {isSignUp ? "Login" : "Sign In"}
          </button>
        </div>
        <div className="panel right-panel">
          <h2>{isSignUp ? "Join Us" : "Welcome Back"}</h2>
          <p>{isSignUp ? "Create an account to get started" : "Continue your journey with us"}</p>
          <button onClick={() => onToggle(true)} className="overlay-btn">
            {isSignUp ? "Register" : "Sign Up"}
          </button>
        </div>
      </div>
    </div>
  );
}

function AuthForm({
  isSignUp,
  form,
  errors,
  isLoading,
  onChange,
  onSubmit,
  onGoogleLogin,
}) {
  return (
    <div className={`form-container ${isSignUp ? "sign-up" : "sign-in"}`}>
      <form onSubmit={onSubmit} noValidate>
        <div className="form-header">
          <h2>{isSignUp ? "Create Account" : "Welcome Back"}</h2>
          <p className="form-subtitle">
            {isSignUp ? "Join our Methodist community" : "Sign in to continue"}
          </p>
        </div>

        {isSignUp && (
          <InputField
            name="name"
            label="Full Name"
            value={form.name}
            onChange={onChange}
            disabled={isLoading}
            required
            autoComplete="name"
            error={errors.name}
          />
        )}

        <InputField
          name="email"
          type="email"
          label="Email Address"
          value={form.email}
          onChange={onChange}
          disabled={isLoading}
          required
          autoComplete="email"
          error={errors.email}
        />

        <InputField
          name="password"
          type="password"
          label="Password"
          value={form.password}
          onChange={onChange}
          disabled={isLoading}
          required
          error={errors.password}
        />

        <button type="submit" className="submit-btn" disabled={isLoading}>
          {isLoading ? <Spinner /> : isSignUp ? "Create Account" : "Sign In"}
        </button>

        <div className="divider">
          <span>or continue with</span>
        </div>

        <button
          type="button"
          className="google-btn"
          onClick={onGoogleLogin}
          disabled={isLoading}
        >
          {isLoading ? <Spinner /> : <><FcGoogle /> Google</>}
        </button>
      </form>
    </div>
  );
}

export default function Auth({ onLogin, showToast }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }, []);

  const resetForm = useCallback(() => {
    setFormData({
      name: "",
      email: "",
      password: "",
    });
    setErrors({});
  }, []);

  const validate = useCallback(() => {
    const newErrors = {};

    if (isSignUp && !formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (!validatePassword(formData.password)) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, isSignUp]);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const res = await signInWithPopup(auth, googleProvider);
      onLogin(res.user);
      showToast?.("Welcome back!", "success");
    } catch (error) {
      showToast?.(getErrorMessage(error.code), "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      if (isSignUp) {
        const res = await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );
        await updateProfile(res.user, { displayName: formData.name.trim() });
        onLogin({ ...res.user, displayName: formData.name.trim() });
        showToast?.("Account created successfully!", "success");
      } else {
        const res = await signInWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );
        onLogin(res.user);
        showToast?.("Welcome back!", "success");
      }

      resetForm();
    } catch (error) {
      showToast?.(getErrorMessage(error.code), "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggle = (signUp) => {
    setIsSignUp(signUp);
    resetForm();
  };

  return (
    <div className={`auth-container ${isSignUp ? "active" : ""}`}>
      <AuthForm
        isSignUp={isSignUp}
        form={formData}
        errors={errors}
        isLoading={isLoading}
        onChange={handleChange}
        onSubmit={handleAuth}
        onGoogleLogin={handleGoogleLogin}
      />
      <OverlayPanel isSignUp={isSignUp} onToggle={handleToggle} />
    </div>
  );
}
