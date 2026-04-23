/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Servicos from "./pages/Servicos";
import Galeria from "./pages/Galeria";
import Precos from "./pages/Precos";
import Sobre from "./pages/Sobre";
import Faq from "./pages/Faq";
import Agendamento from "./pages/Agendamento";
import Contato from "./pages/Contato";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="servicos" element={<Servicos />} />
          <Route path="galeria" element={<Galeria />} />
          <Route path="precos" element={<Precos />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="faq" element={<Faq />} />
          <Route path="agendamento" element={<Agendamento />} />
          <Route path="contato" element={<Contato />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
