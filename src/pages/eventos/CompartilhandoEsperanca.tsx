import React from 'react';
import Layout from '../../components/Layout';
import PageTitle from '../../components/PageTitle';

export default function CompartilhandoEsperanca() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#f14042]">
      <div className="py-0">
        <PageTitle title="COMPARTILHANDO ESPERANÇA" />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        <div className="flex items-center justify-center py-16">
          <div className="bg-white rounded-inaas-lg p-12 shadow-xl text-center">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Em breve</h3>
            <p className="text-gray-600">
              Fotos e informações sobre este evento serão disponibilizadas em breve.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}