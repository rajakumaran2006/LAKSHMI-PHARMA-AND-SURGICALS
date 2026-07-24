import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { ProductDetails } from "./pages/ProductDetails";
import { Products } from "./pages/Products";
import { PitchDeck } from "./pages/PitchDeck";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/products" element={<Layout><Products /></Layout>} />
      <Route path="/product/:id" element={<Layout><ProductDetails /></Layout>} />
      <Route path="/pitch" element={<PitchDeck />} />
    </Routes>
  );
}
