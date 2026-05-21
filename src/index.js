// Importa React
import React from "react";

// Importa ReactDOM
import ReactDOM from "react-dom/client";

// Importa el componente App
import App from "./App";

// Crea la raíz de React
const root = ReactDOM.createRoot(document.getElementById("root"));

// Renderiza la aplicación
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);