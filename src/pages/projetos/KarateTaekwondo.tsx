import React from 'react';
import Layout from '../../components/Layout';
import PageTitle from '../../components/PageTitle';
import KarateTaekwondoGallery from '../../components/KarateTaekwondoGallery';

export default function KarateTaekwondo() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#004aac]">
      <div className="py-0">
        <PageTitle 
          title="KARATÊ E TAEKWONDO" 
          subtitle="No INAAS acreditamos que o esporte é uma poderosa ferramenta de transformação social. Através do Karatê e do Taekwondo, oferecemos muito mais do que aulas de artes marciais: proporcionamos disciplina, respeito, autoconfiança e saúde física e emocional."
        />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        <KarateTaekwondoGallery />
      </div>
    </Layout>
  );
}