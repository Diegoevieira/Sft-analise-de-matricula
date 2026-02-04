import { Routes, Route } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";
import { AnaliseCompletaPage } from "@/pages/AnaliseCompletaPage";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/analise-conformidade" element={<AnaliseCompletaPage />} />
    </Routes>
  );
}

export default App;
