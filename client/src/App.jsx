import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";
import Navbar from "./components/Navbar";
import UploadPage from "./pages/UploadPage";
import ResultPage from "./pages/ResultPage";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import FeaturesPage from "./pages/FeaturesPage";
import LoginPage from "./pages/LoginPage";
import ReviewsPage from "./pages/ReviewsPage";
import Loader from "./components/Loader";
import Footer from "./components/Footer";
import { uploadResume } from "./services/api";

function App() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("resumeUser");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem("resumeReviews");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleUpload = async (file, options = {}) => {
    setError("");
    setUploadError("");
    setLoading(true);
    try {
      const res = await uploadResume(file, options);
      setResult({ ...res, meta: options });
      const next = [
        {
          fileName: res.fileName,
          overallScore: res.overallScore,
          atsScore: res.atsScore,
          suggestions: res.suggestions,
          date: new Date().toLocaleString(),
          meta: options,
        },
        ...reviews,
      ].slice(0, 10);
      setReviews(next);
      localStorage.setItem("resumeReviews", JSON.stringify(next));
    } catch (err) {
      const message = err.message || "Upload failed";
      setUploadError(message);
      setError("");
    } finally {
      setLoading(false);
    }
  };

  const login = (userData) => {
    setUser(userData);
    setResult(null);
    setError("");
    localStorage.setItem("resumeUser", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setResult(null);
    setError("");
    localStorage.removeItem("resumeUser");
  };

  const onBack = () => {
    setResult(null);
  };

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar user={user} onLogout={logout} />
        {loading && <Loader />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/login"
            element={<LoginPage onLogin={login} onError={setError} />}
          />
          <Route
            path="/upload"
            element={
              user ? (
                <UploadPage
                  onUpload={handleUpload}
                  uploadError={uploadError}
                  result={result}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/result"
            element={
              user ? (
                <ResultPage result={result} onBack={onBack} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/reviews"
            element={
              user ? (
                <ReviewsPage reviews={reviews} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
