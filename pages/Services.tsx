import React from 'react';
import { useTranslation } from 'react-i18next';
import { Layers, CheckCircle2, ShieldCheck, Tag, ZoomIn } from 'lucide-react';

export const Services: React.FC = () => {
  const { t } = useTranslation();

  const details = [
    {
      icon: Layers,
      title: t('home.cards.selection.title'),
      desc: t('home.cards.selection.desc'),
      longDesc: t('home.cards.selection.longDesc')
    },
    {
      icon: CheckCircle2,
      title: t('home.cards.control.title'),
      desc: t('home.cards.control.desc'),
      longDesc: t('home.cards.control.longDesc')
    },
    {
      icon: ShieldCheck,
      title: t('home.cards.wetblue.title'),
      desc: t('home.cards.wetblue.desc'),
      longDesc: t('home.cards.wetblue.longDesc')
    },
    {
      icon: Tag,
      title: t('home.cards.custom.title'),
      desc: t('home.cards.custom.desc'),
      longDesc: t('home.cards.custom.longDesc')
    }
  ];

  // Using Picsum for placeholders. In production, these would be specific leather textures.
  const galleryImages = [
    "/1.jpg",
    "/2-1024x768.jpg", // Tall image
    "/3-768x576.jpg",
    "/4-1024x768.jpg",
    "/5-768x1024.jpg",   // Tall image
    "/6-768x576.jpg",
    "/7.jpg",
    "/8.jpg",
    "/9.jpg",
    "/11-1-768x576.jpg",
  ];

  return (
    <div className="w-full bg-stone-50 min-h-screen">
       <div className="bg-stone-900 py-16 text-white text-center">
         <h1 className="text-4xl font-bold mb-4">{t('services.title')}</h1>
         <p className="text-stone-400 max-w-2xl mx-auto px-4">{t('services.description')}</p>
       </div>

       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
         {/* Detailed Services Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
            {details.map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-stone-100 flex flex-col items-start hover:shadow-md transition-shadow">
                <div className="p-3 bg-stone-100 rounded-lg mb-6">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-stone-900 mb-3">{item.title}</h3>
                <p className="text-stone-600 mb-4 font-medium" dangerouslySetInnerHTML={{ __html: item.desc }} />
                <p className="text-stone-500 text-sm leading-relaxed border-t border-stone-100 pt-4 mt-auto">
                  {item.longDesc}
                </p>
              </div>
            ))}
         </div>

         {/* Gallery Section */}
         <div className="space-y-8">
            <h2 className="text-3xl font-bold text-stone-900 text-center">{t('services.gallery_title')}</h2>
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {galleryImages.map((src, idx) => (
                <div key={idx} className="relative overflow-hidden rounded-lg break-inside-avoid">
                  <img
                    src={src} 
                    alt="Lavorazione pellame" 
                    className="w-full h-auto object-cover transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
         </div>
       </div>
    </div>
  );
};

export default Services;
