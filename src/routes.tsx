import { Routes, Route } from "react-router-dom";
import App from "./App";
import Login from "./pages/Login";

function AppRoutes() {
  return (
    <Routes>
      {/* Open app directly (UI + login at bottom) */}
      <Route path="/" element={<App />} />  

      {/* Optional separate login page if needed */}
      <Route path="/login" element={<Login />} /> 
    </Routes>
  );
}

export default AppRoutes;
