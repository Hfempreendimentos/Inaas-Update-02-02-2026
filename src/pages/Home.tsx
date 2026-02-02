import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const navigationButtons = [
  { label: 'CONTATO', path: '/contato' },
  { label: 'REDES SOCIAIS', path: '/redes-sociais' },
  { label: 'COLABORADORES', path: '/colaboradores' },
  { label: 'GALERIA', path: '/galeria' },
  { label: 'EVENTOS', path: '/eventos' },
  { label: 'TRANSPARÊNCIA', path: '/transparencia' },
  { label: 'INSTITUCIONAL', path: '/institucional' },
  { label: 'PROJETOS', path: '/projetos' }
];

export default function Home() {
  return (
    <Layout showLogo={true} headerColor="bg-[#004aad]">
      <div className="py-8 md:py-12">
        {/* Mobile Layout - Vertical Stack */}
        <div className="block md:hidden">
          {/* Título Principal Mobile */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white uppercase tracking-wide">
              CONHEÇA O INAAS
            </h1>
          </div>

          {/* Card Janela do Navegador Mobile */}
          <div className="mb-8 max-w-lg mx-auto">
            <img
              src="https://i.ibb.co/whC4Xv5G/imagem-sess-o-1.png"
              alt="Banner INAAS"
              className="w-full rounded-inaas-lg"
            />
          </div>

          {/* Grade de Botões Mobile - 1 coluna */}
          <div className="grid grid-cols-1 gap-4 max-w-lg mx-auto">
            {navigationButtons.map((button, index) => (
              <Link
                key={index}
                to={button.path}
                className="bg-white text-inaas-blue-light font-semibold text-base uppercase py-4 px-6 rounded-full text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
                aria-label={`Ir para ${button.label}`}
              >
                {button.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop Layout - Side by Side */}
        <div className="hidden md:flex items-center justify-center gap-16 max-w-7xl mx-auto">
          {/* Lado Esquerdo - Card Janela do Navegador */}
          <div className="flex-shrink-0">
            <img
              src="https://i.ibb.co/whC4Xv5G/imagem-sess-o-1.png"
              alt="Banner INAAS"
              className="w-[500px] rounded-inaas-lg"
            />
          </div>

          {/* Lado Direito - Título e Botões */}
          <div className="flex-1 max-w-lg">
            {/* Título Principal Desktop */}
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-white uppercase tracking-wide leading-none">
                CONHEÇA O INAAS
              </h1>
            </div>

            {/* Grade de Botões Desktop - 2 colunas */}
            <div className="grid grid-cols-2 gap-6">
              {navigationButtons.map((button, index) => (
                <Link
                  key={index}
                  to={button.path}
                  className="bg-white text-inaas-blue-light font-semibold text-base uppercase py-5 px-6 rounded-full text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
                  aria-label={`Ir para ${button.label}`}
                >
                  {button.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}