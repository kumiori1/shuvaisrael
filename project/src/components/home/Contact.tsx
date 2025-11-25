import React from 'react';
import { useTranslation } from 'react-i18next';
import Section from '../common/Section';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();

  return (
    <Section
      id="contact"
      title={t('contact.title')}
      subtitle={t('contact.subtitle')}
      className="bg-white"
    >
      <div className="max-w-3xl mx-auto">
        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-secondary-900 text-white p-8 rounded-lg shadow-lg"
        >
          <h3 className="text-2xl font-bold mb-6 text-primary-400">
            {isRTL ? 'פרטי קשר' : language === 'fr' ? 'Informations de contact' : 'Contact Information'}
          </h3>
          
          <div className="space-y-6">
            <div className="flex items-start">
              <MapPin className="w-6 h-6 text-primary-400 mr-4 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-lg mb-1">{t('contact.address')}</h4>
                <p className="text-gray-300">{t('common.address')}</p>
                <div className="flex gap-4 mt-3">
                  <a 
                    href="waze://?q=252+Sunny+Isles+Blvd%2C+Sunny+Isles+Beach%2C+FL+33160"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    <span>Waze</span>
                  </a>
                  <a 
                    href="https://maps.google.com/?q=252+Sunny+Isles+Blvd,+Sunny+Isles+Beach,+FL+33160"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    <span>Maps</span>
                  </a>
                </div>
              </div>
            </div>
            
            <div className="flex items-start">
              <Phone className="w-6 h-6 text-primary-400 mr-4 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-lg mb-1">{t('contact.phone')}</h4>
                <p className="text-gray-300">+1 (786) 968-4801</p>
                <p className="text-gray-300 text-sm mt-1">
                  {isRTL ? 'הרב מיכאל חדד:' : language === 'fr' ? 'Rabbin Michael Hadad:' : 'Rabbi Michael Hadad:'} +1 (559) 699-1579
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <Mail className="w-6 h-6 text-primary-400 mr-4 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-lg mb-1">{t('contact.email')}</h4>
                <p className="text-gray-300">shuvaisraelsunnyisles@gmail.com</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default Contact;