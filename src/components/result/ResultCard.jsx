export default function ResultCard({ item }) {
  // --- Native CSS Inline Object Styles ---
  const styles = {
    row: {
      borderBottom: "1px solid rgba(255, 255, 255, 0.6)",
      paddingBottom: "12px",
      paddingTop: "24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "16px",
      width: "100%",
      boxSizing: "border-box",
    },
    statementText: {
      color: "#ffffff",
      fontSize: "16px",
      fontWeight: "300",
      letterSpacing: "0.5px",
      margin: 0,
    },
    iconWrapper: {
      flexShrink: 0,
    },
    successCircle: {
      width: "20px",
      height: "20px",
      backgroundColor: "#a3e635",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    errorCircle: {
      width: "20px",
      height: "20px",
      backgroundColor: "rgba(52, 55, 60, 0.8)",
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
  };

  return (
    <div style={styles.row}>
      {/* User Answer Text */}
      <p style={styles.statementText}>{item.userAnswer}</p>

      {/* Styled Circle Icons */}
      <div style={styles.iconWrapper}>
        {item.isCorrect ? (
          /* Checkmark Icon Container */
          <div style={styles.successCircle}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="#707378"
              style={{ width: "14px", height: "14px" }}
            >
              <path
                fillRule="evenodd"
                d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        ) : (
          /* Cross Icon Container */
          <div style={styles.errorCircle}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="#ffffff"
              style={{ width: "14px", height: "14px" }}
            >
              <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}