import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import HomePage from "./pages/HomePage";
import TestPage from "./pages/TestPage";
import EditPage from "./pages/EditPage";
import ResultPage from "./pages/ResultPage";

export default function App() {
  // --- Pure Inline CSS Styles ---
  const styles = {
    appContainer: {
      display: "flex",
      flexDirection: "column",
      minHeight: "100vh",
      fontFamily: "sans-serif",
    },
    topBar: {
      height: "80px", // Increased height slightly to match the image spacing scale
      backgroundColor: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-start",
      // Generous left padding to align the logo exactly where it sits in your screenshot
      padding: "0 14.5%", 
      position: "fixed", // Keeps it locked to the top of the browser window
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100, // Keeps it layer-stacked above all other page content
      boxSizing: "border-box",
    },
    logo: {
      height: "36px", // Perfectly scales the "purplezone" style logo text height
      width: "auto",
      display: "block",
    },
    pageContent: {
      marginTop: "80px", // Adjusted to match the header height so content flows cleanly underneath
      flex: 1,
      display: "flex",
      flexDirection: "column",
    },
  };

  return (
    <BrowserRouter>
      <div style={styles.appContainer}>
        
        {/* Flat White Top Bar Layout */}
        <header style={styles.topBar}>
          <img 
            src="/logo.png" 
            alt="purplezone logo" 
            style={styles.logo} 
          />
        </header>

        {/* Core Router Container Wrapper */}
        <div style={styles.pageContent}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/test" element={<TestPage />} />
            <Route path="/edit" element={<EditPage />} />
            <Route path="/result" element={<ResultPage />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}