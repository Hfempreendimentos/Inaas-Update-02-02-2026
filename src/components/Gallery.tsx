import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  'https://i.ibb.co/NdkK3WsP/3.jpg',
  'https://i.ibb.co/V0jgTX2N/4.jpg',
  'https://i.ibb.co/YFhpBZn3/5.jpg',
  'https://i.ibb.co/3ymXFsQH/6.jpg',
  'https://i.ibb.co/5XS3y9qB/1.jpg',
  'https://i.ibb.co/XkF1v0kL/2.jpg',
  'https://i.ibb.co/9mQj0ZgD/bd5bbe53-c456-4f45-b3fa-2455c97c5acf.jpg',
  'https://i.ibb.co/twQPvkVH/cesta-basica-projeto.jpg',
  'https://i.ibb.co/KcBnbLgv/IMG-0264.jpg',
  'https://i.ibb.co/1tmyLqXN/IMG-0265.jpg',
  'https://i.ibb.co/gFM1rBvY/pexels-photo-186077-jpeg.jpg',
  'https://i.ibb.co/tTJfQzBq/88e50f11-4b7d-47ab-8bbd-de0015aa4028.jpg',
  'https://i.ibb.co/R4TYTyXY/6850e212-c286-4303-9ae4-3836618d3dc0.jpg',
  'https://i.ibb.co/0ppBxBm4/karate.jpg',
  'https://i.ibb.co/DHHHgND9/taekendo.jpg',
  'https://i.ibb.co/p6n93yxB/Whats-App-Image-2025-09-10-at-15-09-091.jpg',
  'https://i.ibb.co/tTYBYgJp/3.jpg',
  'https://i.ibb.co/sd6KcjZT/4.jpg',
  'https://i.ibb.co/PsDSGckn/1.jpg',
  'https://i.ibb.co/nM2xN5M5/2.jpg'
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState('');

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const openModal = (image: string) => {
    setModalImage(image);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalImage('');
  };

  return (
    <>
      <div className="relative max-w-4xl mx-auto">
        {/* Carrossel Principal */}
        <div className="relative overflow-hidden rounded-inaas-lg shadow-xl">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {images.map((image, index) => (
              <div key={index} className="w-full flex-shrink-0">
                <img
                  src={image}
                  alt={`Galeria INAAS ${index + 1}`}
                  className="w-full h-80 md:h-96 object-cover cursor-pointer"
                  onClick={() => openModal(image)}
                />
              </div>
            ))}
          </div>

          {/* Setas de Navegação */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
            aria-label="Imagem anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
            aria-label="Próxima imagem"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Indicadores */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-white scale-110' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
                aria-label={`Ir para imagem ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Miniaturas */}
        <div className="grid grid-cols-6 gap-2 mt-4">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`aspect-square overflow-hidden rounded-lg transition-all duration-300 ${
                index === currentIndex 
                  ? 'ring-2 ring-inaas-orange scale-105' 
                  : 'opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={image}
                alt={`Miniatura ${index + 1}`}
                className="w-full h-full object-cover cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  openModal(image);
                }}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl max-h-full">
            <img
              src={modalImage}
              alt="Imagem ampliada"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-70 transition-all"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}