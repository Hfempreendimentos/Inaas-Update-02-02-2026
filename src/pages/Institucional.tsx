import React from 'react';
import { Heart, Eye, Target } from 'lucide-react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';

export default function Institucional() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#ffde58]">
      <div className="py-0">
        <PageTitle 
          title="INSTITUCIONAL" 
          pageType="institucional"
          titleColor="text-[#0d3a66]"
          isInHeader={false}
        />
      </div>
      
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        
        <div className="space-y-12 md:space-y-16">
          {/* Quem Somos */}
          <div>
            <h2 className="text-3xl font-bold text-[#0d3a66] mb-8 text-center">Quem Somos</h2>
            <div className="text-[#0d3a66] text-lg leading-relaxed space-y-6">
              <p>
                Somos o INAAS – Instituto Nacional de Apoio e Assistência Social, uma organização sem fins lucrativos que nasceu do coração de pessoas que acreditam no poder da solidariedade. Nosso propósito é simples e profundo: cuidar de vidas, transformar histórias e gerar oportunidades.
              </p>
              
              <p>
                Acreditamos que cada pessoa carrega em si um potencial único, e que quando existe apoio, carinho e acesso às ferramentas certas, esse potencial floresce.
              </p>
              
              <p>
                Estamos presentes em diferentes áreas como: Saúde, esporte, cultura, capacitação profissional, agro e projetos sociais voltados especialmente para mulheres e famílias. Nossa força vem da união de corações que querem fazer o bem.
              </p>
            </div>
          </div>

          {/* Valores */}
          <div>
            <div className="flex items-center justify-center mb-8">
              <Heart className="w-8 h-8 text-[#0d3a66] mr-4" />
              <h2 className="text-3xl font-bold text-[#0d3a66]">Valores</h2>
            </div>
            <div className="space-y-4 text-[#0d3a66] text-lg">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#0d3a66] rounded-full mt-3 flex-shrink-0"></div>
                <p><strong>Amor ao próximo</strong> – tudo o que fazemos nasce do cuidado genuíno com as pessoas.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#0d3a66] rounded-full mt-3 flex-shrink-0"></div>
                <p><strong>Empatia</strong> – nos colocamos no lugar do outro para enxergar suas necessidades e sonhos.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#0d3a66] rounded-full mt-3 flex-shrink-0"></div>
                <p><strong>Respeito e dignidade</strong> – acreditamos que cada vida merece ser valorizada.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#0d3a66] rounded-full mt-3 flex-shrink-0"></div>
                <p><strong>Transparência</strong> – trabalhamos com clareza e verdade em cada ação.</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-[#0d3a66] rounded-full mt-3 flex-shrink-0"></div>
                <p><strong>Esperança</strong> – acreditamos em dias melhores e trabalhamos para construí-los juntos.</p>
              </div>
            </div>
          </div>

          {/* Missão */}
          <div>
            <div className="flex items-center justify-center mb-8">
              <Target className="w-8 h-8 text-[#0d3a66] mr-4" />
              <h2 className="text-3xl font-bold text-[#0d3a66]">Missão</h2>
            </div>
            <p className="text-[#0d3a66] text-lg leading-relaxed text-center">
              Transformar vidas por meio do acolhimento, da solidariedade e da criação de oportunidades, oferecendo suporte integral para que cada pessoa alcance seu melhor e viva com dignidade.
            </p>
          </div>

          {/* Visão */}
          <div>
            <div className="flex items-center justify-center mb-8">
              <Eye className="w-8 h-8 text-[#0d3a66] mr-4" />
              <h2 className="text-3xl font-bold text-[#0d3a66]">Visão</h2>
            </div>
            <p className="text-[#0d3a66] text-lg leading-relaxed text-center">
              Ser uma referência nacional em ações sociais que unem amor, inclusão e transformação, construindo uma sociedade mais justa, humana e solidária.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}