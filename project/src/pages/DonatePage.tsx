import React from 'react';
import { useTranslation } from 'react-i18next';
import Section from '../components/common/Section';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import DonateForm from '../components/donate/DonateForm';
import { GiftIcon, HeartIcon, BookOpenIcon } from 'lucide-react';

const DonatePage: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();

  return (
    <div className="pt-24">
      <div className="bg-secondary-900 text-white py-16 md:py-24">
        <Section>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t('donate.title')}</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            {t('donate.subtitle')}
          </p>
        </Section>
      </div>

      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-serif font-bold mb-6 text-secondary-900">
              {isRTL ? 'עזור לנו לבנות קהילה חזקה' : language === 'fr' ? 'Aidez-nous à construire une communauté forte' : 'Help Us Build a Strong Community'}
            </h2>
            
            <p className="text-secondary-700 mb-6">
              {t('donate.description')}
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-secondary-50 p-6 rounded-lg">
                <div className="bg-primary-500 p-3 rounded-full inline-block mb-3">
                  <HeartIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-secondary-900 mb-2">
                  {isRTL ? 'חסד וצדקה' : language === 'fr' ? 'Chesed et charité' : 'Chesed & Charity'}
                </h3>
                <p className="text-secondary-700 text-sm">
                  {isRTL 
                    ? 'תמיכה בחברי הקהילה הזקוקים לעזרה באמצעות תוכניות הסיוע השונות שלנו.'
                    : language === 'fr'
                    ? 'Soutenir les membres de la communauté dans le besoin grâce à nos divers programmes d\'assistance.'
                    : 'Support community members in need through our various assistance programs.'}
                </p>
              </div>
              
              <div className="bg-secondary-50 p-6 rounded-lg">
                <div className="bg-primary-500 p-3 rounded-full inline-block mb-3">
                  <BookOpenIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-secondary-900 mb-2">
                  {isRTL ? 'חינוך תורני' : language === 'fr' ? 'Éducation Torah' : 'Torah Education'}
                </h3>
                <p className="text-secondary-700 text-sm">
                  {isRTL 
                    ? 'עזרו לנו להרחיב את התוכניות החינוכיות שלנו למבוגרים וילדים.'
                    : language === 'fr'
                    ? 'Aidez-nous à élargir nos programmes éducatifs pour adultes et enfants.'
                    : 'Help us expand our educational programs for adults and children.'}
                </p>
              </div>
              
              <div className="bg-secondary-50 p-6 rounded-lg">
                <div className="bg-primary-500 p-3 rounded-full inline-block mb-3">
                  <GiftIcon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-secondary-900 mb-2">
                  {isRTL ? 'אירועי קהילה' : language === 'fr' ? 'Événements communautaires' : 'Community Events'}
                </h3>
                <p className="text-secondary-700 text-sm">
                  {isRTL 
                    ? 'מימון חגיגות חגים ומפגשי קהילה לאורך השנה.'
                    : language === 'fr'
                    ? 'Financer les célébrations de fêtes et les rassemblements communautaires tout au long de l\'année.'
                    : 'Fund holiday celebrations and community gatherings throughout the year.'}
                </p>
              </div>
              
              <div className="bg-secondary-50 p-6 rounded-lg">
                <div className="bg-primary-500 p-3 rounded-full inline-block mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-secondary-900 mb-2">
                  {isRTL ? 'תחזוקה ופיתוח' : language === 'fr' ? 'Maintenance et développement' : 'Maintenance & Development'}
                </h3>
                <p className="text-secondary-700 text-sm">
                  {isRTL 
                    ? 'שמירה על בית הכנסת שלנו יפה ופונקציונלי לדורות הבאים.'
                    : language === 'fr'
                    ? 'Garder notre synagogue belle et fonctionnelle pour les générations à venir.'
                    : 'Keep our synagogue beautiful and functional for generations to come.'}
                </p>
              </div>
            </div>
            
            <div className="bg-primary-50 border-l-4 border-primary-500 p-6 rounded-lg">
              <h3 className="text-lg font-bold text-secondary-900 mb-2">
                {isRTL ? 'תרומה בדרכים אחרות' : language === 'fr' ? 'Autres façons de donner' : 'Other Ways to Donate'}
              </h3>
              <ul className="list-disc list-inside space-y-2 text-secondary-700">
                <li>
                  {isRTL ? 'העברה בנקאית' : language === 'fr' ? 'Virement bancaire' : 'Bank transfer'}
                </li>
                <li>
                  {isRTL ? 'צ\'ק בדואר' : language === 'fr' ? 'Chèque par courrier' : 'Check by mail'}
                </li>
                <li>
                  {isRTL ? 'נכסים' : language === 'fr' ? 'Titres appréciés' : 'Appreciated securities'}
                </li>
                <li>
                  {isRTL ? 'מתנות מותנות' : language === 'fr' ? 'Dons planifiés' : 'Planned giving'}
                </li>
              </ul>
              <p className="mt-4 text-secondary-700">
                {isRTL 
                  ? 'לפרטים נוספים על אפשרויות תרומה אלה, אנא צרו קשר עם המשרד שלנו.'
                  : language === 'fr'
                  ? 'Pour plus de détails sur ces options de don, veuillez contacter notre bureau.'
                  : 'For details on these donation options, please contact our office.'}
              </p>
            </div>
          </motion.div>
          
          <DonateForm />
        </div>
      </Section>
    </div>
  );
};

export default DonatePage;