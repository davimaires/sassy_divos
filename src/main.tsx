import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./components/App.tsx";
import Button from "./components/Button.tsx";
import "./styles/App.css";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Button />
        <App />
    </StrictMode>
);
