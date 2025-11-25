import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../common/Button';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const DonateForm: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();
  
  const handleDonate = () => {
    window.open('https://www.paypal.com/ncp/payment/TE45M9VL6WJ3W', '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-lg shadow-xl p-8 border-t-4 border-primary-500"
    >
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-secondary-900 mb-4">
          {isRTL ? 'תרום לבית הכנסת' : language === 'fr' ? 'Faire un don à notre synagogue' : 'Donate to Our Synagogue'}
        </h3>
        <p className="text-secondary-700">
          {isRTL 
            ? 'תרומתך תסייע לנו להמשיך בפעילות הקהילתית ובשירותי בית הכנסת'
            : language === 'fr'
            ? 'Votre don nous aide à maintenir nos activités communautaires et les services de la synagogue'
            : 'Your donation helps us maintain our community activities and synagogue services'}
        </p>
      </div>

      <Button 
        type="button" 
        variant="primary" 
        className="w-full py-4 text-lg"
        onClick={handleDonate}
      >
        {t('donate.donateNow')}
      </Button>
      
      <p className="text-center text-sm text-secondary-600 mt-4">
        {t('donate.taxDeductible')}
      </p>
    </motion.div>
  );
};

export default DonateForm;