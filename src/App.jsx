import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ScreenTest from "./pages/ScreenTest";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/screen-test" element={<ScreenTest />} />
    </Routes>
  );
}