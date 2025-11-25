import React from 'react';
import { useTranslation } from 'react-i18next';
import Section from '../common/Section';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();

  return (
    <Section id="about" className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-secondary-900">
            {t('about.title')}
          </h2>
          
          <p className="text-secondary-700 mb-6">
            {t('about.synagogueDescription')}
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="bg-primary-500 absolute top-6 -right-6 bottom-6 -left-6 rounded-lg -z-10"></div>
          <img 
            src="https://i.postimg.cc/xjBSkmWT/Chat-GPT-Image-Jun-4-2025-09-40-14-AM.png" 
            alt="Synagogue Interior" 
            className="rounded-lg w-full h-full object-cover shadow-xl"
          />
        </motion.div>
      </div>
      
      <div className="mt-20 pt-16 border-t border-gray-200">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="bg-secondary-900 absolute top-6 -right-6 bottom-6 -left-6 rounded-lg -z-10"></div>
            <img 
              src="https://i.postimg.cc/nhv78HGn/img1088460-1.webp" 
              alt="Rabbi Yashiyahu Yosef Pinto" 
              className="rounded-lg w-full h-full object-cover shadow-xl"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <h3 className="text-3xl font-serif font-bold mb-4 text-secondary-900">
              {t('about.rabbiTitle')}
            </h3>
            
            <h4 className="text-2xl font-medium text-primary-500 mb-4">
              {t('about.rabbiName')}
            </h4>
            
            <p className="text-secondary-700 mb-6">
              {t('about.rabbiDescription')}
            </p>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default About;