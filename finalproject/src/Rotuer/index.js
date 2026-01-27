import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../Pages/Home"; 
import SearchedPet from '../MPages/FindPetSearch'
function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/Searched" element={<SearchedPet />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
