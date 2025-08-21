import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css"; // Tailwind 사용 시 반드시 설정 확인

createRoot(document.getElementById("root")).render(<App />);
