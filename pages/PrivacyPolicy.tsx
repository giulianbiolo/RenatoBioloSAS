import React from 'react';
import { useTranslation } from 'react-i18next';


export const PrivacyPolicy: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full bg-stone-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-16">
          <h1 className="text-4xl font-bold text-stone-900 mb-4">{t('privacy_policy.title')}</h1>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('privacy_policy.description') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('privacy_policy.data_treatment')}</h2>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('privacy_policy.data_treatment_desc') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('privacy_policy.data_place')}</h2>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('privacy_policy.data_place_desc') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('privacy_policy.treated_data')}</h2>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('privacy_policy.treated_data_desc') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('privacy_policy.finality')}</h2>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('privacy_policy.finality_desc') }} />
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
