import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TransactionPage from "./pages/TransactionPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/transaction" element={<TransactionPage />} />
      </Routes>
    </BrowserRouter>
  );
}