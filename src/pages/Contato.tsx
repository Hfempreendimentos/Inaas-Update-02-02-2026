import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';

export default function Contato() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#004aad]">
      <div className="py-0">
        <PageTitle title="CONTATO" />
      </div>
      
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        
          <div className="space-y-8 md:space-y-12">
          {/* Informações de Contato */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div className="rounded-inaas p-6 md:p-8">
              <div className="flex items-center space-x-4 mb-4">
                <MessageCircle className="w-6 h-6 text-inaas-orange" />
                <h3 className="text-xl font-semibold text-white">WhatsApp</h3>
              </div>
              <p className="text-white/90 text-lg">+55 61 99306-9094</p>
            </div>

            <div className="rounded-inaas p-6 md:p-8">
              <div className="flex items-center space-x-4 mb-4">
                <Phone className="w-6 h-6 text-inaas-orange" />
                <h3 className="text-xl font-semibold text-white">Telefone</h3>
              </div>
              <p className="text-white/90 text-lg">+55 61 99306-9094</p>
            </div>

            <div className="rounded-inaas p-6 md:p-8">
              <div className="flex items-center space-x-4 mb-4">
                <Mail className="w-6 h-6 text-inaas-orange" />
                <h3 className="text-xl font-semibold text-white">E-mail</h3>
              </div>
              <p className="text-white/90 text-lg break-all">institutoinaas@gmail.com</p>
            </div>

            <div className="rounded-inaas p-6 md:p-8">
              <div className="flex items-center space-x-4 mb-4">
                <MapPin className="w-6 h-6 text-inaas-orange" />
                <h3 className="text-xl font-semibold text-white">Endereço</h3>
              </div>
              <div className="text-white/90 text-sm md:text-base leading-relaxed">
                <p>SETOR SHSN CH 02 CJ A1 LOTE 13 TRECHO III, SALA 01 FUNDOS</p>
                <p>CEILANDIA SUL (CEILANDIA), Brasília - DF</p>
                <p className="font-semibold mt-2">CEP.: 72236800</p>
                <p>61 98845412</p>
              </div>
            </div>
          </div>

          {/* Mapa */}
          <div className="mt-12">
            <h3 className="text-2xl font-semibold text-white mb-6 text-center">Localização</h3>
            <div className="rounded-inaas overflow-hidden shadow-xl">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.9876543210123!2d-48.1257310!3d-15.8296590!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935bcc463e918455%3A0xcb0657d09a63d056!2sSETOR%20SHSN%20CH%2002%20CJ%20A1%20LOTE%2013%20TRECHO%20III%2C%20SALA%2001%20FUNDOS%2C%20Ceil%C3%A2ndia%20Sul%2C%20Bras%C3%ADlia%20-%20DF%2C%2072236-800!5e0!3m2!1spt-BR!2sbr!4v1640995200000!5m2!1spt-BR!2sbr"
                width="100%" 
                height="420" 
                style={{ border: 0, borderRadius: '20px' }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização do INAAS"
              ></iframe>
            </div>
          </div>
          </div>
        </div>
    </Layout>
  );
}