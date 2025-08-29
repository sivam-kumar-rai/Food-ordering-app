import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const hoot = ReactDOM.createRoot(document.getElementById("root"));

hoot.render(
  <StrictMode>
    <App />
  </StrictMode>
);
