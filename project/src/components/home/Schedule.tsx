import React from 'react';
import { useTranslation } from 'react-i18next';
import Section from '../common/Section';
import { Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../common/Button';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const Schedule: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();

  const prayerTimes = [
    {
      day: t('schedule.weekday'),
      services: [
        { name: t('schedule.shacharit') + ' (Sunday)', time: '8:00 AM' },
        { name: t('schedule.shacharit') + ' (Monday - Thursday)', time: '7:45 AM' },
        { name: t('schedule.mincha'), time: '7:00 PM' },
        { name: t('schedule.arvit'), time: '7:45 PM' },
      ],
    },
    {
      day: t('schedule.shabbat'),
      services: [
        { name: t('schedule.mincha') + ' / Kabbalat Shabbat (Friday)', time: '7:00 PM' },
        { name: t('schedule.shacharit'), time: '9:00 AM' },
        { name: t('schedule.mincha'), time: '7:00 PM' },
      ],
    },
  ];

  const serviceCard = (day: string, services: { name: string; time: string }[], index: number) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-primary-500"
    >
      <h3 className="text-xl font-bold text-secondary-900 mb-4 flex items-center">
        <Calendar className="mr-2 text-primary-500" size={20} />
        {day}
      </h3>
      <ul className="space-y-3">
        {services.map((service, idx) => (
          <li key={idx} className="flex justify-between items-center pb-2 border-b border-gray-100">
            <div className="flex items-center">
              <Clock className="mr-2 text-primary-400" size={16} />
              <span className="text-secondary-700">{service.name}</span>
            </div>
            <span className="font-medium text-secondary-900">{service.time}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );

  return (
    <Section 
      id="schedule" 
      title={t('schedule.title')}
      className="bg-gray-50"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        {prayerTimes.map((time, index) => (
          <React.Fragment key={time.day}>
            {serviceCard(time.day, time.services, index)}
          </React.Fragment>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link 
          to="/schedule" 
          onClick={() => window.scrollTo(0, 0)}
        >
          <Button variant="outline">
            {isRTL ? 'צפה בלוח זמנים מלא' : language === 'fr' ? 'Voir l\'horaire complet' : 'View Full Schedule'}
          </Button>
        </Link>
      </div>
    </Section>
  );
};

export default Schedule;