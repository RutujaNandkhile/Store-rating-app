import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/SIGNUP";
import Stores from "./pages/Stores";
import Ratings from "./pages/Ratings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
       <Route path="/stores" element={<Stores />} />
         <Route path="/rating" element={<Ratings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;