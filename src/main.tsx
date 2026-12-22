import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Importa los estilos de Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";

import "../src/styles.css";

import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
