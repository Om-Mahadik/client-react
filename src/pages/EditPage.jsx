import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import EditableStatement from "../components/test/EditableStatement";

export default function EditPage() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    const storedStatements = localStorage.getItem("statements");
    if (storedStatements) {
      setAnswers(JSON.parse(storedStatements));
    }
  }, []);

  const handleChange = (index, value) => {
    const updatedAnswers = [...answers];
    updatedAnswers[index] = value;
    setAnswers(updatedAnswers);
  };

  const handleSubmit = async () => {
    try {
      const response = await api.post("/test/submit", { answers });
      localStorage.setItem("result", JSON.stringify(response.data.result));
      navigate("/result");
    } catch (error) {
      console.log(error);
    }
  };

  // --- Pure Inline CSS Styles ---
  const styles = {
    main: {
      minHeight: "100vh",
      backgroundColor: "#34373c",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "sans-serif",
      boxSizing: "border-box"
    },
    card: {
      backgroundColor: "#707378",
      padding: "80px 64px",
      borderRadius: "32px",
      width: "100%",
      maxWidth: "672px",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      boxSizing: "border-box"
    },
    heading: {
      fontSize: "20px",
      fontWeight: "700",
      marginBottom: "56px",
      color: "#ffffff",
      letterSpacing: "0.5px"
    },
    listContainer: {
      display: "flex",
      flexDirection: "column",
      width: "100%",
      maxWidth: "512px",
      gap: "24px",
      marginBottom: "64px"
    },
    buttonContainer: {
      width: "100%",
      display: "flex",
      justifyContent: "center"
    },
    button: {
      backgroundColor: "#b3b6bc",
      color: "#55585d",
      fontWeight: "600",
      padding: "12px 40px",
      borderRadius: "12px",
      border: "none",
      cursor: "pointer",
      letterSpacing: "0.5px",
      fontSize: "14px",
      boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
      transition: "background-color 0.2s"
    }
  };

  return (
    <main style={styles.main}>
      <div style={styles.card}>
        {/* Title Heading */}
        <h1 style={styles.heading}>Test 1</h1>

        {/* Dynamic Inputs Container */}
        <div style={styles.listContainer}>
          {answers.map((statement, index) => (
            <EditableStatement
              key={index}
              value={statement}
              onChange={(e) => handleChange(index, e.target.value)}
            />
          ))}
        </div>

        {/* Centered Submit Button */}
        <div style={styles.buttonContainer}>
          <button
            onClick={handleSubmit}
            style={styles.button}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#c4c7cc"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#b3b6bc"}
          >
            Submit
          </button>
        </div>
      </div>
    </main>
  );
}