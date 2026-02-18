import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-stone-900 text-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white tracking-wider">Renato Biolo S.a.S</h3>
            <p className="text-stone-400 text-sm leading-relaxed max-w-xs">
              {t('footer.company_description')}
            </p>
            <div className="flex space-x-4 pt-2">
              <a target="_blank" href="https://www.linkedin.com/in/renato-biolo-a2179b53/" className="text-stone-400 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">{t('nav.contact')}</h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 shrink-0 text-primary-foreground" />
                <span>Via Milano, 5<br />36072 Chiampo (VI), Italia</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 shrink-0 text-primary-foreground" />
                <span>+39 335 528 8053</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 shrink-0 text-primary-foreground" />
                <span>biolorenato@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">{t('footer.quick_links')}</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li><Link to="/" className="hover:text-white transition-colors">{t('nav.home')}</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">{t('nav.services')}</Link></li>
              <li><Link to="/contacts" className="hover:text-white transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500">
          <p>{t('footer.copyright_logo')} {new Date().getFullYear()} {t('footer.copyright_company')}</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span>{t('footer.vat')}</span>
            <span><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></span>
            <span><Link to="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link></span>
          </div>
        </div>
      </div>
    </footer>
  );
};