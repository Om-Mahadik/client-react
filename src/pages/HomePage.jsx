import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import AuthForm from "../components/auth/AuthForm";

export default function HomePage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const response = await api.post("/auth/login", {
          email: formData.email,
          password: formData.password,
        });
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
      } else {
        await api.post("/auth/register", formData);
        const loginResponse = await api.post("/auth/login", {
          email: formData.email,
          password: formData.password,
        });
        localStorage.setItem("token", loginResponse.data.token);
        localStorage.setItem("user", JSON.stringify(loginResponse.data.user));
      }
      navigate("/test");
    } catch (error) {
      alert("Something went wrong");
    }
  };

  // --- Pure Inline CSS Styles ---
  const styles = {
    main: {
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      fontFamily: "sans-serif",
      overflow: "hidden",
      position: "relative",
      backgroundColor: "#4e5257",
      boxSizing: "border-box"
    },
    leftBgImage: {
      width: "63.7%",
      height: "100vh",
      backgroundImage: "url('/auth-bg.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat"
    },
    rightSolidBg: {
      width: "36.3%",
      height: "100vh"
    },
    overlayContainer: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: "flex",
      alignItems: "center",
      boxSizing: "border-box",
      pointerEvents: "none",
      zIndex: 10
    },
    alignmentWidthBox: {
      width: "100%",
      display: "flex",
      // Locks the alignment starting line directly onto the image separation boundary
      justifyContent: "flex-start", 
      paddingLeft: "52.5%", 
      boxSizing: "border-box"
    },
    card: {
      backgroundColor: "#ffffff",
      padding: "56px 48px",
      borderRadius: "8px",
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
      width: "100%",
      maxWidth: "380px",
      minHeight: "420px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      pointerEvents: "auto",
      boxSizing: "border-box"
    },
    tabHeader: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "28px",
      fontSize: "11px",
      letterSpacing: "1.5px",
      marginTop: "8px"
    },
    tabButton: (isActive) => ({
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: 0,
      transition: "color 0.2s",
      fontWeight: isActive ? "700" : "500",
      color: isActive ? "#555555" : "#a3a3a3"
    }),
    divider: {
      color: "#e5e5e5",
      fontWeight: "300"
    },
    formWrapper: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      margin: "16px 0"
    }
  };

  return (
    <main style={styles.main}>
      {/* Split background layout mapping */}
      <div style={styles.leftBgImage} />
      <div style={styles.rightSolidBg} />

      {/* Floating alignment overlay */}
      <div style={styles.overlayContainer}>
        <div style={styles.alignmentWidthBox}>
          
          <div style={styles.card}>
            {/* Upper Navigation Tabs */}
            <div style={styles.tabHeader}>
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                style={styles.tabButton(!isLogin)}
              >
                REGISTER
              </button>
              <span style={styles.divider}>|</span>
              <button
                type="button"
                onClick={() => setIsLogin(true)}
                style={styles.tabButton(isLogin)}
              >
                LOGIN
              </button>
            </div>

            {/* Injected Form Element */}
            <div style={styles.formWrapper}>
              <AuthForm
                isLogin={isLogin}
                formData={formData}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
              />
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}