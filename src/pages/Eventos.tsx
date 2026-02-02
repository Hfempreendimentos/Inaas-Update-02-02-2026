import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';

const eventos = [
  { label: 'AÇÃO QUE ALIMENTA', path: '/eventos/acao-que-alimenta' },
  { label: 'COMPARTILHANDO ESPERANÇA', path: '/eventos/compartilhando-esperanca' },
  { label: 'BAZAR DO BEM', path: '/eventos/bazar-do-bem' },
  { label: 'GESTOS QUE TRANSFORMAM', path: '/eventos/gestos-que-transformam' }
];

export default function Eventos() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#f14042]">
      <div className="py-0">
        <PageTitle 
          title="EVENTOS" 
          subtitle="Encontros, feiras, oficinas e rodas de conversa. Vínculos fortes e participação social.

• Mutirões e campanhas
• Oficinas temáticas
• Rodas de diálogo"
          pageType="eventos"
        />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {eventos.map((evento, index) => (
            <Link
              key={index}
              to={evento.path}
              className="bg-white text-[#f14042] font-semibold text-base md:text-lg uppercase py-6 px-6 md:px-8 rounded-full text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 leading-tight min-h-[80px] md:min-h-0 flex items-center justify-center"
              aria-label={`Ir para ${evento.label}`}
            >
              {evento.label}
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}