import React from 'react';
import { useTranslation } from 'react-i18next';
import { Accordion } from '../components/ui/Accordion';

export const About: React.FC = () => {
  const { t } = useTranslation();

  const accordionItems = [
    {
      title: t('about.accordion.reliability'),
      content: t('about.accordion.reliability_desc')
    },
    {
      title: t('about.accordion.quality'),
      content: t('about.accordion.quality_desc')
    },
    {
      title: t('about.accordion.efficiency'),
      content: t('about.accordion.efficiency_desc')
    },
    {
      title: t('about.accordion.scalability'),
      content: t('about.accordion.scalability_desc')
    },
    {
      title: t('about.accordion.partnership'),
      content: t('about.accordion.partnership_desc')
    }
  ];

  return (
    <div className="w-full bg-white">
      {/* Header */}
      <div className="bg-stone-100 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900">{t('about.title')}</h1>
          <p className="mt-4 text-xl text-stone-600 max-w-3xl">{t('about.subtitle')}</p>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Text Content */}
          <div className="space-y-8">
            <div className="prose prose-lg prose-stone">
              <h3 className="text-2xl font-semibold text-primary mb-4">{t('about.our_story')}</h3>
              <p className="text-stone-700 leading-loose">
                {t('about.story_text')}
              </p>
              
              <h3 className="text-2xl font-semibold text-primary mt-8 mb-4">{t('about.our_mission')}</h3>
              <p className="text-stone-700 leading-loose">
                {t('about.mission_text')}
              </p>
            </div>

            <div className="mt-12">
               <h4 className="text-lg font-bold text-stone-900 mb-6 uppercase tracking-wider">{t('about.our_values')}</h4>
               <Accordion items={accordionItems} />
            </div>
          </div>

          {/* Image Side */}
          <div className="relative h-full min-h-[400px] rounded-xl overflow-hidden shadow-2xl">
            <img 
              src="/1.jpg"
              alt="Leather Goods" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Overlay card */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-sm p-6 rounded-lg shadow-lg border-l-4 border-primary">
              <p className="text-stone-800 font-medium italic">
                {t('about.our_values_text')}
              </p>
              <p className="text-stone-500 text-sm mt-2">- Renato Biolo</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;
