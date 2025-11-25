import React from 'react';
import { useTranslation } from 'react-i18next';
import Section from '../common/Section';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import type { Service } from '../../types';

const Services: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();

  const services: Service[] = [
    {
      id: '1',
      title: t('services.britMilah'),
      description: t('services.britMilahDesc'),
      image: 'https://i.postimg.cc/cLb41Xtf/image.jpg',
    },
    {
      id: '2',
      title: t('services.aliyahLaTorah'),
      description: t('services.aliyahLaTorahDesc'),
      image: 'https://i.postimg.cc/s2HSrYsL/image.jpg',
    },
    {
      id: '3',
      title: t('services.shabbatHolidayMeals'),
      description: t('services.shabbatHolidayMealsDesc'),
      image: 'https://i.postimg.cc/qMHK4MHp/image.jpg',
    },
    {
      id: '4',
      title: t('services.memorial'),
      description: t('services.memorialDesc'),
      image: 'https://i.postimg.cc/8PLh6fmF/image.jpg',
    },
    {
      id: '5',
      title: t('services.torahClasses'),
      description: t('services.torahClassesDesc'),
      image: 'https://i.postimg.cc/0y8JKWN3/image.jpg',
    },
  ];

  return (
    <Section
      id="services"
      title={t('services.title')}
      subtitle={t('services.subtitle')}
      className="bg-white"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div className="h-48 overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-secondary-900 mb-3">{service.title}</h3>
              <p className="text-secondary-700">{service.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Services;