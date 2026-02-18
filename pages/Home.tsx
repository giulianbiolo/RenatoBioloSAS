import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Tag } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

export const Home: React.FC = () => {
  const { t } = useTranslation();

  const services = [
    {
      id: 'selection',
      icon: <Layers className="h-10 w-10 text-primary mb-4" />,
      title: t('home.cards.selection.title'),
      desc: t('home.cards.selection.desc')
    },
    {
      id: 'control',
      icon: <CheckCircle2 className="h-10 w-10 text-primary mb-4" />,
      title: t('home.cards.control.title'),
      desc: t('home.cards.control.desc')
    },
    {
      id: 'wetblue',
      icon: <ShieldCheck className="h-10 w-10 text-primary mb-4" />,
      title: t('home.cards.wetblue.title'),
      desc: t('home.cards.wetblue.desc')
    },
    {
      id: 'custom',
      icon: <Tag className="h-10 w-10 text-primary mb-4" />,
      title: t('home.cards.custom.title'),
      desc: t('home.cards.custom.desc')
    }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/4-1024x768.jpg" // Image In the Background
            alt="Leather texture background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-linear-to-b from-transparent to-stone-900/90" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-6 drop-shadow-lg">
            {t('hero.title')}
          </h1>
          <p className="text-lg sm:text-xl text-stone-200 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/services">
              <Button size="lg" className="min-w-[200px] text-lg cursor-pointer">
                {t('hero.cta')} <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contacts">
              <Button variant="outline" size="lg" className="min-w-[200px] text-lg border-white text-white hover:bg-white hover:text-stone-900 cursor-pointer">
                {t('nav.contact')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-stone-900 sm:text-4xl mb-4">{t('home.services_title')}</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="border-t-4 border-t-primary hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="flex justify-center md:justify-start">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: service.desc }} />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Decorative Strip */}
      <div className="h-4 bg-linear-to-r from-stone-800 via-primary to-stone-800" />
    </div>
  );
};

export default Home;
