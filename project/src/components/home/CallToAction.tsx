import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';
import Button from '../common/Button';

const CallToAction: React.FC = () => {
  const { isRTL, language } = useLanguage();

  return (
    <section className="bg-secondary-900 py-16 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://i.postimg.cc/vBS3NWW1/Chat-GPT-Image-Jun-4-2025-09-38-06-AM.png')] bg-cover bg-center opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            {isRTL ? 'תצטרף אלינו למניין מחר?' : language === 'fr' ? 'Nous rejoindrez-vous pour le minyan de demain ?' : 'Will you join us for tomorrow\'s minyan?'}
          </h2>
          
          <p className="text-xl text-gray-300 mb-8">
            {isRTL 
              ? 'מחכים לך בשובה ישראל סאני איילס'
              : language === 'fr'
              ? 'Nous vous attendons à Shuva Israel Sunny Isles'
              : 'Waiting for you at Shuva Israel Sunny Isles'}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://wa.link/p208o4" target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="lg">
                {isRTL ? 'צור קשר בוואטסאפ' : language === 'fr' ? 'Contactez-nous sur WhatsApp' : 'Contact us on WhatsApp'}
              </Button>
            </a>
            
            <a href="tel:+17869684801">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-white hover:bg-white hover:text-secondary-900"
              >
                {isRTL ? 'התקשר אלינו' : language === 'fr' ? 'Appelez-nous' : 'Call us'}
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;