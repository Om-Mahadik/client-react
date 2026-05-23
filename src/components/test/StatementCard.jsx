export default function StatementCard({ statement }) {
  const styles = {
    container: {
      width: "100%",
      backgroundColor: "transparent",
      borderBottom: "1px solid rgba(255, 255, 255, 0.6)",
      paddingBottom: "12px",
      paddingTop: "16px",
      color: "#ffffff",
      fontSize: "16px",
      fontWeight: "300",
      letterSpacing: "0.5px",
      userSelect: "none",
      boxSizing: "border-box"
    }
  };

  return (
    <div style={styles.container}>
      {statement}
    </div>
  );
}