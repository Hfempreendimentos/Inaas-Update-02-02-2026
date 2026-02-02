import React from 'react';
import { FileText, DollarSign, Download } from 'lucide-react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';
import TransparenciaGallery from '../components/TransparenciaGallery';

export default function Transparencia() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-inaas-indigo">
      <div className="py-0">
        <PageTitle 
          title="TRANSPARÊNCIA" 
          subtitle="Comprometidos com a ética e a responsabilidade, divulgamos nossos relatórios, prestações de contas e documentos oficiais."
        />
      </div>
      
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        
          <div className="space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="rounded-inaas p-6 md:p-8">
              <div className="flex items-center space-x-4 mb-4">
                <FileText className="w-8 h-8 text-inaas-orange" />
                <h3 className="text-2xl font-semibold text-white">Relatórios Anuais</h3>
              </div>
              <p className="text-white/90 text-lg">
                Atividades, números e aprendizados.
              </p>
            </div>

            <div className="rounded-inaas p-6 md:p-8">
              <div className="flex items-center space-x-4 mb-4">
                <DollarSign className="w-8 h-8 text-inaas-orange" />
                <h3 className="text-2xl font-semibold text-white">Prestação de Contas</h3>
              </div>
              <p className="text-white/90 text-lg">
                Entradas, saídas e critérios de seleção.
              </p>
            </div>
          </div>

          {/* Seção de Documentos para Download */}
          <div>
            <h3 className="text-2xl font-semibold text-white mb-8 text-center">
              Documentos Oficiais
            </h3>
            <p className="text-white/90 text-lg mb-8 text-center max-w-4xl mx-auto">
              Visando garantir a transparência e o acesso público às informações, conforme estabelecido pelo Supremo Tribunal Federal, apresentamos a seguir o detalhamento das emendas parlamentares recebidas.
            </p>
            <p className="text-white/90 text-base mb-6 text-center">
              Clique para fazer download.
            </p>
            <div className="flex flex-col items-center space-y-4">
              <a
                href="https://drive.usercontent.google.com/download?id=1nC6XMcu8COBa8v89qQwuNK2Ksexq037v&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Ata de Eleição termo de posse Nomeação do Representante Legal da Entidade</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=12R-W5DH4Cvu5-GMFIsv0uT5g6aUiEoCh&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Cadastro Nacional da Pessoa Jurídica</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=1cMGbbrn37pUPVbY_ct1uUrml_LEghh91&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Transparência</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=1dXGUI_SFBr1g5UKNDZspHNM4Ms4CZOL6&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Estatuto</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=1iAfPzyAG95F9MWKsyQkELpKNTn19ee9Q&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>SEI_MC - Termo de Fomento</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=1VwU1VgZZ7TLP2P6gjrOCi6SxDsHIXn9P&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Termo de Fomento Nº 975910/2025</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=1n2i5IKSsG_N3qToohzqcvoKKd7gYTcW4&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Termo de Fomento Nº 987834/2025</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=1Q2IZrndIsAg8Ohnn3_89gillAK0FPwmR&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Proposta 029990-2025 - Instrumento n 975910 - PROJETO SOL QUALIFICA MULHER</span>
              </a>

              <a
                href="https://drive.usercontent.google.com/download?id=1swLXk0uKvoRrCH4xxXoRTvQr0P6hmGut&export=download"
                download
                target="_blank"
                className="w-auto px-6 py-3 rounded-lg font-bold no-underline bg-[#2b4053] text-white hover:bg-[#1e2d3a] transition-colors duration-300 flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Proposta 060560-2025 - Instrumento n 987834 - PROJETO MULHERES EM MOVIMENTO</span>
              </a>

            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-white mb-8 text-center">
              Galeria de Atividades
            </h3>
            <TransparenciaGallery />
          </div>
          </div>
        </div>
    </Layout>
  );
}