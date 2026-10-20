// Mirrors src/site/main.tsx exactly (StrictMode + DataProvider + App + index.css).
import { StrictMode } from "react";
import App from "./App.tsx";
import { DataProvider } from "./context/DataContext";
import "./index.css";

export default function SiteRoot() {
  return (
    <StrictMode>
      <DataProvider>
        <App />
      </DataProvider>
    </StrictMode>
  );
}
