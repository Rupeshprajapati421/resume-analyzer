import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signup, login } from "../services/api";

const LoginPage = ({ onLogin, onError }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!email || !password) {
      setMessage("Email and password are required.");
      return;
    }

    setLoading(true);
    try {
      const payload = isSignup
        ? await signup({ name: name || email.split("@")[0], email, password })
        : await login({ email, password });

      onLogin({
        name: payload.name,
        email: payload.email,
        token: payload.token,
      });
      localStorage.setItem(
        "resumeUser",
        JSON.stringify({
          name: payload.name,
          email: payload.email,
          token: payload.token,
        }),
      );
      navigate("/upload");
    } catch (err) {
      const errMsg = err.message?.replace(/^Error:\s*/, "") || "Login failed";
      setMessage(errMsg);
      if (onError) onError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>{isSignup ? "Create an Account" : "Welcome Back"}</h1>
      <p>
        {isSignup
          ? "Sign up to start analyzing resumes and track your results."
          : "Login to analyze resumes and view results."}
      </p>
      <form onSubmit={submit} className="card">
        {isSignup && (
          <label>
            Full name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              required
            />
          </label>
        )}
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Please wait..." : isSignup ? "Create account" : "Login"}
        </button>
        {message && (
          <p className="error" style={{ marginTop: "10px" }}>
            {message}
          </p>
        )}
      </form>
      <div className="card" style={{ marginTop: "10px", textAlign: "center" }}>
        <small>
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <button
            type="button"
            className="btn secondary btn-sm"
            onClick={() => {
              setIsSignup((prev) => !prev);
              setMessage("");
            }}
            style={{ marginLeft: "4px" }}
          >
            {isSignup ? "Login" : "Create account"}
          </button>
        </small>
      </div>
    </div>
  );
};

export default LoginPage;
