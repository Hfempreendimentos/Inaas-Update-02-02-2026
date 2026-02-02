import React from 'react';
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  showLogo?: boolean;
  showBackButton?: boolean;
  headerColor?: string;
}

export default function Layout({ children, showLogo = false, showBackButton = false, headerColor = 'bg-inaas-blue' }: LayoutProps) {
  const navigate = useNavigate();

  // Scroll para o topo quando o componente for montado
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header colorido */}
      <div className={`${headerColor} pb-8 md:pb-12`}>
      {showLogo && (
        <div className="pt-8 pb-4">
          <div className="max-w-6xl mx-auto px-6 md:px-12 text-center">
            <Link to="/">
              <img 
                src="https://i.ibb.co/Y7JngdC3/Nova-logo.png" 
                alt="INAAS Logo" 
                className="h-auto w-72 md:w-80 mx-auto hover:opacity-80 transition-opacity"
              />
            </Link>
          </div>
        </div>
      )}
      {showBackButton && (
        <div className="pt-6 pb-2">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <button 
              onClick={() => navigate(-1)}
              className="inline-flex items-center space-x-2 text-white/90 hover:text-white transition-colors group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-medium">Voltar</span>
            </button>
          </div>
        </div>
      )}
        <div className="max-w-6xl mx-auto px-6 md:px-12">
        {children}
        </div>
      </div>
      <Footer />
    </div>
  );
}