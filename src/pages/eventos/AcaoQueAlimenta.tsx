import React, { useState } from 'react';
import Layout from '../../components/Layout';
import PageTitle from '../../components/PageTitle';
import AcaoQueAlimentaGallery from '../../components/AcaoQueAlimentaGallery';

export default function AcaoQueAlimenta() {
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const [isVideo, setIsVideo] = useState(false);

  const newGalleryMedia = [
    { url: 'https://res.cloudinary.com/dis2easfx/video/upload/v1761406054/video2_zud9ii.mp4', type: 'video' },
    { url: 'https://res.cloudinary.com/dis2easfx/video/upload/v1761406054/video3_ymka0u.mp4', type: 'video' },
    { url: 'https://res.cloudinary.com/dis2easfx/video/upload/v1761406055/video8_lg7e0j.mp4', type: 'video' },
    { url: 'https://res.cloudinary.com/dis2easfx/video/upload/v1761406055/video5_zoei3r.mp4', type: 'video' },
    { url: 'https://res.cloudinary.com/dis2easfx/video/upload/v1761406056/video9_keicmk.mp4', type: 'video' },
    { url: 'https://res.cloudinary.com/dis2easfx/video/upload/v1761406055/video1_bjs1de.mp4', type: 'video' },
    { url: 'https://res.cloudinary.com/dis2easfx/video/upload/v1761406056/video6_yrul7z.mp4', type: 'video' },
    { url: 'https://res.cloudinary.com/dis2easfx/video/upload/v1761406056/video7_wmrchl.mp4', type: 'video' },
    { url: 'https://res.cloudinary.com/dis2easfx/video/upload/v1761406071/video4_mdvobr.mp4', type: 'video' },
    { url: 'https://i.ibb.co/jv7n0p3L/img-1.jpg', type: 'image' },
    { url: 'https://i.ibb.co/Z69bM9Vn/img-2.jpg', type: 'image' },
    { url: 'https://i.ibb.co/FCkcKsx/img-3.jpg', type: 'image' },
    { url: 'https://i.ibb.co/PBC8Y7L/img-4.jpg', type: 'image' },
    { url: 'https://i.ibb.co/S4v3v3CG/img-5.jpg', type: 'image' },
    { url: 'https://i.ibb.co/V0G34WFH/img-6.jpg', type: 'image' },
    { url: 'https://i.ibb.co/hx0RQhKm/img-7.jpg', type: 'image' },
    { url: 'https://i.ibb.co/4gXYw4L2/img-8.jpg', type: 'image' },
    { url: 'https://i.ibb.co/tTgWCSGN/img-9.jpg', type: 'image' },
    { url: 'https://i.ibb.co/KxQL65jQ/img-10.jpg', type: 'image' },
    { url: 'https://i.ibb.co/j9xt19hp/img-11.jpg', type: 'image' }
  ];

  const handleMediaClick = (url: string, type: string) => {
    setSelectedMedia(url);
    setIsVideo(type === 'video');
  };

  const closeModal = () => {
    setSelectedMedia(null);
    setIsVideo(false);
  };

  return (
    <Layout showLogo={true} showBackButton={true} headerColor="bg-[#f14042]">
      <div className="py-0">
        <PageTitle
          title="AÇÃO QUE ALIMENTA"
          subtitle=""
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 md:py-16">
        <div className="mb-12">
          <p className="text-white text-base leading-relaxed whitespace-pre-line">
            ✨ Grande Ação Social no Instituto INAAS! ✨
            {'\n\n'}
            Neste fim de semana, o Instituto INAAS, em parceria com a Igreja Mundial do Poder de Deus, realizou uma grande ação social na comunidade Sol Nascente, marcada por momentos de alegria, emoção e solidariedade! 💖
            {'\n\n'}
            Foram entregues 230 cestas básicas e mais de 500 brinquedos às famílias e crianças da comunidade, levando sorrisos, esperança e muito amor a quem mais precisa. 🎁🧺
            {'\n\n'}
            Essa ação reforça o compromisso do INAAS em servir com empatia e promover o bem coletivo, mostrando que a união transforma vidas e espalha luz onde há necessidade. 🌟
            {'\n\n'}
            Gratidão a todos os voluntários, parceiros e colaboradores que fizeram parte dessa linda corrente do bem.
            Juntos, mostramos que a solidariedade é o maior gesto de amor! ❤
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {newGalleryMedia.map((media, index) => (
            <div
              key={index}
              className="aspect-square overflow-hidden rounded-lg cursor-pointer hover:opacity-80 transition-opacity bg-gray-100"
              onClick={() => handleMediaClick(media.url, media.type)}
            >
              {media.type === 'video' ? (
                <video
                  src={media.url}
                  className="w-full h-full object-cover"
                  muted
                  playsInline
                />
              ) : (
                <img
                  src={media.url}
                  alt={`Ação social ${index + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mb-12 p-6 bg-gray-50 rounded-lg">
          <p className="text-gray-800 text-base leading-relaxed whitespace-pre-line">
            Entrega regular de alimentos para famílias em vulnerabilidade. Critérios claros e acompanhamento social.
            {'\n\n'}
            • Cadastro atualizado{'\n'}
            • Prestação de contas{'\n'}
            • Doações de pessoas e empresas
          </p>
        </div>

        <AcaoQueAlimentaGallery />
      </div>

      {selectedMedia && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-7xl max-h-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white text-4xl hover:text-gray-300 transition-colors"
            >
              ×
            </button>
            {isVideo ? (
              <video
                src={selectedMedia}
                controls
                autoPlay
                className="max-w-full max-h-[90vh] object-contain"
              />
            ) : (
              <img
                src={selectedMedia}
                alt="Visualização ampliada"
                className="max-w-full max-h-[90vh] object-contain"
              />
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}