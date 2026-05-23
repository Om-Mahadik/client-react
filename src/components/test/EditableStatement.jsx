export default function EditableStatement({ value, onChange }) {
  const styles = {
    input: {
      width: "100%",
      backgroundColor: "transparent",
      border: "none",
      borderBottom: "1px solid rgba(255, 255, 255, 0.6)",
      paddingBottom: "12px",
      paddingTop: "16px",
      color: "#ffffff",
      fontSize: "16px",
      fontWeight: "300",
      letterSpacing: "0.5px",
      outline: "none",
      boxSizing: "border-box"
    }
  };

  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      style={styles.input}
      onFocus={(e) => e.currentTarget.style.borderBottomColor = "#ffffff"}
      onBlur={(e) => e.currentTarget.style.borderBottomColor = "rgba(255, 255, 255, 0.6)"}
    />
  );
}