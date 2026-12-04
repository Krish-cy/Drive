import Homepage from "./pages/homepage";
import Signin from "./pages/signin";
import Signup from "./pages/signup";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'


export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Homepage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
