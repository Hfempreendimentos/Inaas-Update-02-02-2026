import React from 'react';
import Layout from '../../components/Layout';
import PageTitle from '../../components/PageTitle';
import ProjetoEmAndamento from '../../components/ProjetoEmAndamento';

export default function MexeSolNascente() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#004aac]">
      <div className="py-0">
        <PageTitle title="MEXE SOL NASCENTE" subtitle="(EM ANDAMENTO)" />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        <ProjetoEmAndamento />
      </div>
    </Layout>
  );
}