import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#014bae] text-white py-8">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center">
          <div className="mb-4">
            <img 
              src="https://i.ibb.co/Y7JngdC3/Nova-logo.png" 
              alt="INAAS Logo" 
              className="h-auto w-64 mx-auto mb-3"
            />
            <p className="text-sm text-white/70 mb-2">
              CNPJ: 35.580.874/0001-40
            </p>
            <p className="text-xs text-white/60 italic">
              "Compartilhando Sonhos, Transformando Vidas"
            </p>
          </div>
          
          <div className="border-t border-white/20 pt-4">
            <Link 
              to="/politica-privacidade" 
              className="text-white/80 hover:text-white text-sm underline transition-colors"
            >
              Política de Privacidade
            </Link>
            <p className="text-xs text-white/60 mt-2">
              © 2025 INAAS. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}