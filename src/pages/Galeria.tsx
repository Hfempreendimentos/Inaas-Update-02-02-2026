import React from 'react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import Gallery from '../components/Gallery';

export default function GaleriaPage() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-inaas-red">
      <div className="py-0">
        <PageTitle 
          title="GALERIA" 
          subtitle="Cada imagem conta uma história de dedicação, solidariedade e transformação. Na nossa galeria, você poderá acompanhar de perto as ações realizadas pelo INAAS, desde os projetos sociais até os momentos de aprendizado e conquistas dos participantes. Este espaço é um convite para ver como juntos conseguimos levar esporte, apoio e esperança a tantas vidas."
        />
      </div>
      
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        <Gallery />
        </div>
    </Layout>
  );
}