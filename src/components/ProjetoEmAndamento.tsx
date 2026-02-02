import React from 'react';
import { Clock } from 'lucide-react';

export default function ProjetoEmAndamento() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="bg-white rounded-inaas-lg p-12 shadow-xl text-center max-w-md">
        <Clock className="w-16 h-16 text-inaas-orange mx-auto mb-6" />
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Projeto em Andamento</h3>
        <p className="text-gray-600">
          Este projeto está sendo desenvolvido e em breve teremos mais informações para compartilhar.
        </p>
      </div>
    </div>
  );
}