import React from 'react';
import { useTranslation } from 'react-i18next';


export const CookiePolicy: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full bg-stone-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-16">
          <h1 className="text-xl font-bold text-stone-900 mb-4">{t('cookie_policy.sec1')}</h1>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('cookie_policy.sec1_desc') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('cookie_policy.sec2')}</h2>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('cookie_policy.sec2_desc') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('cookie_policy.sec3')}</h2>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('cookie_policy.sec3_desc') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('cookie_policy.sec4')}</h2>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('cookie_policy.sec4_desc') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('cookie_policy.sec5')}</h2>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('cookie_policy.sec5_desc') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('cookie_policy.sec6')}</h2>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('cookie_policy.sec6_desc') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('cookie_policy.sec7')}</h2>
          <p className="text-stone-600 text-md [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-4" dangerouslySetInnerHTML={{ __html: t('cookie_policy.sec7_desc') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('cookie_policy.sec8')}</h2>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('cookie_policy.sec8_desc') }} />
          <br />
          <h2 className="text-xl font-bold text-stone-900 mb-2">{t('cookie_policy.sec9')}</h2>
          <p className="text-stone-600 text-md [&>a]:text-blue-500" dangerouslySetInnerHTML={{ __html: t('cookie_policy.sec9_desc') }} />
          <br />
          <h3 className="text-md italic text-stone-400 mb-2">{t('cookie_policy.final_banner')}</h3>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;
