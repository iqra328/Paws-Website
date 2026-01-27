import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../Pages/Home"; 
import HealthStart from "../Pages/HealthStart.jsx"; 

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/healthCheckUp" element={<HealthStart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
