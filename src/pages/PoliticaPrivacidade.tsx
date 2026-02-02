import React from 'react';
import { Phone, Mail, Instagram } from 'lucide-react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';

export default function PoliticaPrivacidade() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-inaas-blue">
      <div className="py-0">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white uppercase mb-2">
            INAAS
          </h1>
          <p className="text-xl md:text-2xl text-white/90 italic mb-4">
            "COMPARTILHANDO SONHOS, TRANSFORMANDO VIDAS"
          </p>
          <p className="text-lg text-white/80 mb-6">
            INSTITUTO NACIONAL DE ASSISTÊNCIA E APOIO SOCIAL
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-white/90">
            <div className="flex items-center space-x-2">
              <Phone className="w-5 h-5" />
              <span>61-99306-9094</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-5 h-5" />
              <span>institutoinaas@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
      
        <div className="max-w-4xl mx-auto px-6 md:px-12 py-8 md:py-16">
          <div className="bg-white rounded-inaas-lg p-8 md:p-12 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Política de Privacidade
            </h2>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p className="text-sm text-gray-500 mb-8">
                <strong>Última atualização:</strong> 27 de Agosto de 2024
              </p>

              <p>
                O Instituto Nacional de Assistência e Apoio Social (INAAS), com o lema "Compartilhando Sonhos, Transformando Vidas", valoriza e respeita a sua privacidade. Esta Política de Privacidade explica como coletamos, usamos, compartilhamos e protegemos as suas informações pessoais quando você visita nosso site e interage conosco online.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-4">1. Quem Somos</h3>
              <p>
                Somos uma organização não-governamental (ONG) dedicada a assistência e apoio social. Nossos contatos oficiais são:
              </p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Telefone/WhatsApp: (61) 99306-9094</li>
                <li>E-mail: institutoinaas@gmail.com</li>
                <li>Instagram: @institutoinaas</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-4">2. Quais Dados Pessoais Coletamos?</h3>
              <p>
                Coletamos apenas informações necessárias para os fins explicitados nesta política. Os dados podem incluir:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Informações de Identificação:</strong> Nome completo, e-mail, telefone, endereço (se necessário para recebimento de doações ou benefícios).</li>
                <li><strong>Dados de Interação:</strong> Informações que você nos fornece ao preencher formulários de contato, cadastro para newsletters, ou para se voluntariar.</li>
                <li><strong>Dados de Navegação:</strong> Informações técnicas coletadas automaticamente quando você visita nosso site, como endereço de IP, tipo de navegador, páginas visitadas e tempo gasto no site (através de cookies e tecnologias similares).</li>
                <li><strong>Dados para Doações:</strong> Informações relacionadas a transações financeiras, que são processadas por gateways de pagamento seguros e externos (ex.: PagSeguro, Mercado Pago). O INAAS não armazena dados sensíveis de cartão de crédito.</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-4">3. Como Usamos as Suas Informações?</h3>
              <p>Utilizamos os seus dados pessoais para os seguintes propósitos:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Prestar esclarecimentos e responder às suas solicitações feitas através de nossos canais de contato.</li>
                <li>Enviar newsletters e comunicados sobre nossos projetos, campanhas e impactos sociais (sempre com a opção de descadastro).</li>
                <li>Processar doações e emitir recibos, quando aplicável.</li>
                <li>Gerenciar o cadastro e a atividades de voluntários.</li>
                <li>Melhorar a experiência de navegação em nosso site e analisar estatísticas de acesso (dados agregados e anônimos).</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-4">4. Base Legal para o Tratamento de Dados</h3>
              <p>O tratamento dos seus dados está fundamentado nas seguintes bases legais da LGPD (Lei Geral de Proteção de Dados - Lei 13.709/18):</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Consentimento:</strong> Para o envio de marketing e newsletters.</li>
                <li><strong>Execução de Contrato ou Procedimentos Preliminares:</strong> Para gerenciar seu voluntariado ou processo de doação.</li>
                <li><strong>Interesse Legítimo:</strong> Para melhorar nossos serviços e comunicação sobre o impacto das nossas atividades.</li>
                <li><strong>Cumprimento de Obrigação Legal:</strong> Para manter registros de doações conforme exigido pela lei.</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-4">5. Com Quem Compartilhamos Seus Dados?</h3>
              <p>Seus dados são tratados com confidencialidade e não são comercializados. Podemos compartilhá-los apenas com:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Parceiros e Prestadores de Serviços:</strong> Empresas que nos auxiliam em operações técnicas (hospedagem de site, e-mail marketing, processamento de pagamentos), todos obrigados a seguir rigorosas cláusulas de confidencialidade.</li>
                <li><strong>Autoridades Legais:</strong> Apenas quando exigido por lei, ordem judicial ou autoridade governamental competente.</li>
              </ul>
              <p>
                <strong>Importante:</strong> Utilizamos serviços de processamento de pagamento de terceiros confiáveis para todas as transações financeiras. Esses serviços têm suas próprias políticas de privacidade que regem o uso de suas informações pessoais.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-4">6. Seus Direitos</h3>
              <p>De acordo com a LGPD, você tem o direito de:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Acessar e solicitar uma cópia dos seus dados que tratamos.</li>
                <li>Corrigir dados incompletos, inexatos ou desatualizados.</li>
                <li>Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei.</li>
                <li>Revogar o consentimento a qualquer momento, para as finalidades que se baseiam nele.</li>
                <li>Solicitar a portabilidade dos dados a outro fornecedor de serviço.</li>
              </ul>
              <p>
                Para exercer qualquer um desses direitos, entre em contato conosco através do e-mail institutoinaas@gmail.com ou pelo WhatsApp (61) 99306-9094.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-4">7. Cookies e Tecnologias Semelhantes</h3>
              <p>
                Nosso site pode utilizar cookies para melhorar a performance e a sua experiência. Você pode configurar seu navegador para recusar todos ou alguns cookies. Saiba que isso pode afetar a funcionalidade do site.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-4">8. Segurança das Informações</h3>
              <p>
                Adotamos medidas técnicas e administrativas para proteger seus dados contra acessos não autorizados, perda, alteração ou destruição. No entanto, nenhum método de transmissão ou armazenamento eletrônico é 100% seguro.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-4">9. Alterações nesta Política</h3>
              <p>
                Esta Política de Privacidade pode ser atualizada periodicamente. A versão mais recente sempre estará disponível em nosso site, com a data de "Última atualização" revisada.
              </p>

              <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-4">10. Contato do Encarregado de Dados (DPO)</h3>
              <p>Caso tenha dúvidas sobre esta política ou sobre o tratamento dos seus dados pessoais, entre em contato conosco:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>E-mail: institutoinaas@gmail.com</li>
                <li>Telefone/WhatsApp: (61) 99306-9094</li>
              </ul>

              <div className="border-t border-gray-200 pt-8 mt-12 text-center">
                <p className="text-sm text-gray-500 mb-4">
                  <strong>Última revisão:</strong> 27 de Agosto de 2024
                </p>
                <p className="font-semibold text-gray-800 mb-2">
                  INAAS - Instituto Nacional de Assistência e Apoio Social
                </p>
                <p className="italic text-gray-600 mb-4">
                  "Compartilhando Sonhos, Transformando Vidas"
                </p>
                <div className="flex items-center justify-center space-x-4 text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Instagram className="w-4 h-4" />
                    <span className="text-sm">@institutoinaas</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">61-99306-9094</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">institutoinaas@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </Layout>
  );
}