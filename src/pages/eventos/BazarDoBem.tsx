import React from 'react';
import Layout from '../../components/Layout';
import PageTitle from '../../components/PageTitle';
import BazarDoBemGallery from '../../components/BazarDoBemGallery';

export default function BazarDoBem() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#f14042]">
      <div className="py-0">
        <PageTitle 
          title="BAZAR DO BEM" 
          subtitle="Roupas e utensílios a preços simbólicos. Apoio direto às famílias e geração de recursos para os projetos.

• Triagem e organização
• Venda solidária acessível
• Reaproveitamento responsável"
        />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        <BazarDoBemGallery />
      </div>
    </Layout>
  );
}