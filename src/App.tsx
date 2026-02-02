import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Contato from './pages/Contato';
import RedesSociais from './pages/RedesSociais';
import Colaboradores from './pages/Colaboradores';
import Galeria from './pages/Galeria';
import Eventos from './pages/Eventos';
import Transparencia from './pages/Transparencia';
import Institucional from './pages/Institucional';
import Projetos from './pages/Projetos';
import PoliticaPrivacidade from './pages/PoliticaPrivacidade';
import AcaoQueAlimenta from './pages/eventos/AcaoQueAlimenta';
import CompartilhandoEsperanca from './pages/eventos/CompartilhandoEsperanca';
import BazarDoBem from './pages/eventos/BazarDoBem';
import GestosQueTransformam from './pages/eventos/GestosQueTransformam';
import KarateTaekwondo from './pages/projetos/KarateTaekwondo';
import MexeSolNascente from './pages/projetos/MexeSolNascente';
import ChaveMestra from './pages/projetos/ChaveMestra';
import NovosCapitulos from './pages/projetos/NovosCapitulos';
import ConectaMais from './pages/projetos/ConectaMais';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-inaas-blue">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/redes-sociais" element={<RedesSociais />} />
          <Route path="/colaboradores" element={<Colaboradores />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/transparencia" element={<Transparencia />} />
          <Route path="/institucional" element={<Institucional />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/politica-privacidade" element={<PoliticaPrivacidade />} />
          <Route path="/eventos/acao-que-alimenta" element={<AcaoQueAlimenta />} />
          <Route path="/eventos/compartilhando-esperanca" element={<CompartilhandoEsperanca />} />
          <Route path="/eventos/bazar-do-bem" element={<BazarDoBem />} />
          <Route path="/eventos/gestos-que-transformam" element={<GestosQueTransformam />} />
          <Route path="/projetos/karate-taekwondo" element={<KarateTaekwondo />} />
          <Route path="/projetos/mexe-sol-nascente" element={<MexeSolNascente />} />
          <Route path="/projetos/chave-mestra" element={<ChaveMestra />} />
          <Route path="/projetos/novos-capitulos" element={<NovosCapitulos />} />
          <Route path="/projetos/conecta-mais" element={<ConectaMais />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;