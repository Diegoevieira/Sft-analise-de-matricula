import { Routes, Route } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";
import { AnaliseMatriculaPage } from "@/pages/AnaliseMatriculaPage";
import { AnaliseCertidaoPage } from "@/pages/AnaliseCertidaoPage";
import { CruzamentoDadosPage } from "@/pages/CruzamentoDadosPage";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/analise-matricula" element={<AnaliseMatriculaPage />} />
      <Route path="/analise-certidao" element={<AnaliseCertidaoPage />} />
      <Route path="/cruzamento-dados" element={<CruzamentoDadosPage />} />
    </Routes>
  );
}

export default App;
