import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AsgardeoProvider } from "@asgardeo/react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AsgardeoProvider
      clientId="vUBmaOOwcQ14SEV8aGL9ugh8tYga"
      baseUrl="https://api.asgardeo.io/t/utsuman"
    >
      <App />
    </AsgardeoProvider>
  </StrictMode>
);