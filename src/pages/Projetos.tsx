import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';

const projetos = [
  { label: 'KARATÊ E TAEKWONDO\n(EM ANDAMENTO)', path: '/projetos/karate-taekwondo' },
  { label: 'MEXE SOL NASCENTE\n(EM ANDAMENTO)', path: '/projetos/mexe-sol-nascente' },
  { label: 'CHAVE MESTRA\n(EM ANDAMENTO)', path: '/projetos/chave-mestra' },
  { label: 'NOVOS CAPÍTULOS\n(EM ANDAMENTO)', path: '/projetos/novos-capitulos' },
  { label: 'CONECTA MAIS\n(EM ANDAMENTO)', path: '/projetos/conecta-mais' }
];

export default function Projetos() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#004aac]">
      <div className="py-0">
        <PageTitle 
          title="PROJETOS" 
          pageType="projetos"
          subtitle="Dentre nossas iniciativas, destacamos o Projeto Esporte Social, que promove inclusão, saúde e qualidade de vida através da prática esportiva."
        />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {projetos.map((projeto, index) => (
            <Link
              key={index}
              to={projeto.path}
              className="bg-white text-[#004aac] font-semibold text-base uppercase py-6 px-6 rounded-full text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 whitespace-pre-line leading-tight min-h-[100px] md:min-h-0 flex items-center justify-center"
              aria-label={`Ir para ${projeto.label}`}
            >
              {projeto.label}
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}