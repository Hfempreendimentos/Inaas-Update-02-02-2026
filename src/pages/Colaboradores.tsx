import React from 'react';
import { Heart, Package, Users } from 'lucide-react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';

export default function Colaboradores() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#004aad]">
      <div className="py-0">
        <PageTitle 
          title="COLABORADORES" 
          subtitle="Você mantém os projetos vivos. Escolha uma forma de apoiar."
        />
      </div>
      
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        
          <div className="space-y-12 md:space-y-16">
          {/* Imagem de Colaboradores */}
          <div className="text-center">
            <img 
              src="https://i.ibb.co/Vcy7cm3f/colabora.png" 
              alt="Colaboradores INAAS"
              className="mx-auto max-w-full h-auto rounded-inaas-lg"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="rounded-inaas p-6 md:p-8 text-center">
              <Heart className="w-12 h-12 text-inaas-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-4">Doações Financeiras</h3>
              <div className="text-white/90 space-y-2">
                <p className="font-semibold text-lg">Banco do Brasil</p>
                <p>Ag. 1022-7 • Cc. 77816-8</p>
                <p className="text-sm">Instituto Nacional de Assistencia E Apoio Social, Inaas</p>
              </div>
            </div>

            <div className="rounded-inaas p-6 md:p-8 text-center">
              <Package className="w-12 h-12 text-inaas-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-4">Doação de Itens</h3>
              <p className="text-white/90">
                Alimentos, roupas, materiais escolares e de higiene. Entrega no ponto de arrecadação.
              </p>
            </div>

            <div className="rounded-inaas p-6 md:p-8 text-center">
              <Users className="w-12 h-12 text-inaas-orange mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-4">Voluntariado e Parcerias</h3>
              <p className="text-white/90">
                Doe tempo e habilidades. Empresas parceiras ampliam o alcance.
              </p>
            </div>
          </div>
          </div>
        </div>
    </Layout>
  );
}