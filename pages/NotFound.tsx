import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useTranslation } from 'react-i18next';


export const NotFound: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-center min-h-screen bg-stone-100">
      <div className="flex flex-col items-center">
        <h1 className="font-bold text-stone-800 text-9xl">404</h1>
        <h6 className="mb-2 text-2xl font-bold text-center text-stone-800 md:text-3xl">
          {t('not_found.title').split(' ')[0]} <span className="text-red-500">{t('not_found.title').split(' ')[1]}</span> {t('not_found.title').split(' ')[2]}
        </h6>
        <p className="mb-4 text-center text-stone-500 md:text-lg">
          {t('not_found.subtitle')}
        </p>
        <Link to="/">
          <Button size="lg" className="min-w-[200px] text-lg">
            {t('not_found.homeLink')} <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
