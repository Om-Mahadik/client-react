import { useEffect, useState } from "react";
import ResultCard from "../components/result/ResultCard";

export default function ResultPage() {
  const [result, setResult] = useState(null);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const storedResult = localStorage.getItem("result");
    const storedUser = localStorage.getItem("user");

    if (storedResult) {
      setResult(JSON.parse(storedResult));
    }

    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUserName(parsedUser.name);
    }
  }, []);

  if (!result) {
    return null;
  }

  // --- Native CSS Inline Object Styles ---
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
      alignItems: "center",
      boxSizing: "border-box"
    },
    heading: {
      fontSize: "20px",
      fontWeight: "700",
      marginBottom: "56px",
      color: "#ffffff",
      letterSpacing: "0.5px",
      textAlign: "center"
    },
    highlightGreen: {
      color: "#a3e635"
    },
    listContainer: {
      display: "flex",
      flexDirection: "column",
      width: "100%",
      maxWidth: "512px",
      marginBottom: "64px"
    },
    footerScore: {
      color: "#ffffff",
      fontSize: "18px",
      fontWeight: "600",
      letterSpacing: "0.5px",
      textAlign: "center"
    }
  };

  return (
    <main style={styles.main}>
      <div style={styles.card}>
        
        {/* Header section */}
        <h1 style={styles.heading}>
          <span style={styles.highlightGreen}>Congratulations:</span> {userName}
        </h1>

        {/* Statements List */}
        <div style={styles.listContainer}>
          {result.detailedResults.map((item, index) => (
            <ResultCard key={index} item={item} />
          ))}
        </div>

        {/* Footer Score section */}
        <div style={styles.footerScore}>
          You successfully corrected{" "}
          <span style={styles.highlightGreen}>
            {result.score}/{result.total}
          </span>{" "}
          errors.
        </div>
      </div>
    </main>
  );
}