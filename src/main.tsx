import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GamePage } from "./routes/index";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GamePage />
  </StrictMode>,
);
