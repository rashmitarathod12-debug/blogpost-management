import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./Context/ThemeContext.jsx";
import "./index.css";
import App from "./App.jsx";
import "./Context/ThemeContext.css";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
);
