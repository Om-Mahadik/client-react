import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import StatementCard from "../components/test/StatementCard";

export default function TestPage() {
  const navigate = useNavigate();
  const [statements, setStatements] = useState([]);

  useEffect(() => {
    fetchStatements();
  }, []);

  const fetchStatements = async () => {
    try {
      const response = await api.get("/test/statements");
      setStatements(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = () => {
    localStorage.setItem("statements", JSON.stringify(statements));
    navigate("/edit");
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
      padding: "12px 48px",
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

        {/* Statements Display Area */}
        <div style={styles.listContainer}>
          {statements.map((statement, index) => (
            <StatementCard
              key={index}
              statement={statement}
            />
          ))}
        </div>

        {/* Centered Edit Navigation Button */}
        <div style={styles.buttonContainer}>
          <button
            onClick={handleEdit}
            style={styles.button}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#c4c7cc"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#b3b6bc"}
          >
            Edit
          </button>
        </div>
      </div>
    </main>
  );
}