import React from 'react';

interface PageTitleProps {
  title: string;
  subtitle?: string;
  isInHeader?: boolean;
  pageType?: 'institucional' | 'eventos' | 'projetos' | 'redes-sociais';
  titleColor?: string;
}

export default function PageTitle({ 
  title, 
  subtitle, 
  isInHeader = true, 
  pageType,
  titleColor 
}: PageTitleProps) {
  const getSymbolImage = () => {
    switch (pageType) {
      case 'institucional':
        return 'https://i.ibb.co/Pz0KHLh0/Simbolo-institucional-png.png';
      case 'eventos':
        return 'https://i.ibb.co/C5FLrMYJ/Simbolo-eventos-png.png';
      case 'projetos':
        return 'https://i.ibb.co/nq79FFRQ/s-mbolo-projetos-png.png';
      case 'redes-sociais':
        return 'https://i.ibb.co/vCfWjQhR/simbolo-redes-sociais-png.png';
      default:
        return null;
    }
  };

  return (
    <div className="text-center mb-8 md:mb-12">
      {getSymbolImage() && (
        <div className="mb-6">
          <img 
            src={getSymbolImage()!} 
            alt={`Símbolo ${pageType}`}
            className={`mx-auto ${pageType === 'redes-sociais' ? 'h-16 md:h-20' : 'w-16 h-16 md:w-20 md:h-20'}`}
          />
        </div>
      )}
      <div className="mb-4">
        <h1 className={`text-3xl md:text-5xl font-bold uppercase ${titleColor || (isInHeader ? 'text-white' : 'text-gray-800')}`}>
          {title}
        </h1>
      </div>
      {subtitle && (
        <p className={`text-lg md:text-xl max-w-4xl mx-auto ${titleColor ? 'text-gray-600' : (isInHeader ? 'text-white/90' : 'text-gray-600')}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}