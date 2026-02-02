import React from 'react';
import { Instagram, Facebook, Youtube, Music } from 'lucide-react';
import Layout from '../components/Layout';
import PageTitle from '../components/PageTitle';

export default function RedesSociais() {
  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#facf1c]">
      <div className="py-0">
        <PageTitle 
          title="REDES SOCIAIS" 
          pageType="redes-sociais"
          titleColor="text-[#0d3a66]"
          isInHeader={false}
        />
      </div>
      
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-[#0d3a66] text-lg md:text-xl mb-8">
              Acompanhe nossas ações e impactos diários. Junte-se à nossa comunidade!
            </p>
            
            <div className="flex flex-col gap-6 justify-center items-center max-w-md mx-auto">
              <a
                href="https://www.instagram.com/institutoinaas/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-lg py-4 px-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <Instagram className="w-6 h-6" />
                <span>Instagram</span>
              </a>
              
              <a
                href="https://www.facebook.com/profile.php?id=61568183943091&locale=pt_BR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-blue-600 text-white font-semibold text-lg py-4 px-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <Facebook className="w-6 h-6" />
                <span>Facebook</span>
              </a>
              
              <a
                href="https://www.youtube.com/@InaasYoutube"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-red-600 text-white font-semibold text-lg py-4 px-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <Youtube className="w-6 h-6" />
                <span>YouTube</span>
              </a>
              
              <a
                href="https://www.tiktok.com/@institutoinaas"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-black text-white font-semibold text-lg py-4 px-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <Music className="w-6 h-6" />
                <span>TikTok</span>
              </a>
            </div>
          </div>
        </div>
    </Layout>
  );
}