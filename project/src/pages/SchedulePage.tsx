import React from 'react';
import { useTranslation } from 'react-i18next';
import Section from '../components/common/Section';
import { Calendar, Clock, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import type { PrayerTime } from '../types';

const SchedulePage: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();

  // Updated prayer schedule with corrected times
  const weekdaySchedule: PrayerTime = {
    day: t('schedule.weekday'),
    services: [
      { name: t('schedule.shacharit') + ' (Sunday)', time: '8:00 AM' },
      { name: t('schedule.shacharit') + ' (Monday - Thursday)', time: '7:45 AM' },
      { name: t('schedule.mincha'), time: '7:00 PM' },
      { name: t('schedule.arvit'), time: '7:45 PM' },
    ],
  };

  const shabbatSchedule: PrayerTime = {
    day: t('schedule.shabbat'),
    services: [
      { name: t('schedule.mincha') + ' / Kabbalat Shabbat (Friday)', time: '7:00 PM' },
      { name: t('schedule.shacharit'), time: '9:00 AM' },
      { name: t('schedule.mincha'), time: '7:00 PM' },
      { name: t('schedule.arvit') + ' & Havdalah', time: 'Nightfall' },
    ],
  };

  // Updated holiday schedules with correct times
  const holidaySchedule: PrayerTime[] = [
    {
      day: isRTL ? 'ראש השנה יום א׳' : language === 'fr' ? 'Rosh Hashanah Jour 1' : 'Rosh Hashanah Day 1',
      services: [
        { name: isRTL ? 'מנחה של ערב ר״ה' : language === 'fr' ? 'Mincha veille RH' : 'Mincha Erev RH', time: '6:50 PM' },
        { name: t('schedule.shacharit'), time: '8:30 AM' },
        { name: isRTL ? 'תקיעת שופר' : language === 'fr' ? 'Sonnerie Shofar' : 'Shofar Blowing', time: '10:15 AM' },
        { name: isRTL ? 'מנחה של ר״ה' : language === 'fr' ? 'Mincha RH' : 'Mincha RH', time: '7:10 PM' },
        { name: isRTL ? 'ערבית של ר״ה' : language === 'fr' ? 'Arvit RH' : 'Arvit RH', time: '7:45 PM' },
      ],
    },
    {
      day: isRTL ? 'ראש השנה יום ב׳' : language === 'fr' ? 'Rosh Hashanah Jour 2' : 'Rosh Hashanah Day 2',
      services: [
        { name: t('schedule.shacharit'), time: '8:30 AM' },
        { name: isRTL ? 'תקיעת שופר' : language === 'fr' ? 'Sonnerie Shofar' : 'Shofar Blowing', time: '10:15 AM' },
        { name: isRTL ? 'מנחה של ר״ה' : language === 'fr' ? 'Mincha RH' : 'Mincha RH', time: '7:10 PM' },
        { name: isRTL ? 'ערבית של ר״ה והבדלה' : language === 'fr' ? 'Arvit RH et Havdalah' : 'Arvit RH & Havdalah', time: '7:40 PM' },
      ],
    },
    {
      day: isRTL ? 'יום כיפור' : language === 'fr' ? 'Yom Kippour' : 'Yom Kippur',
      services: [
        { name: isRTL ? 'סליחות אחרונות (יום שלישי בלילה)' : language === 'fr' ? 'Dernières Slichot (mardi soir)' : 'Last Selichot (Tuesday night)', time: '12:50 AM' },
        { name: isRTL ? 'מנחה של ערב כיפור (יום רביעי)' : language === 'fr' ? 'Mincha veille YK (mercredi)' : 'Mincha Erev YK (Wednesday)', time: '2:00 PM' },
        { name: isRTL ? 'לך אלי תשוקתי' : language === 'fr' ? 'Lecha Eli Teshukati' : 'Lecha Eli Teshukati', time: '6:40 PM' },
        { name: 'Kol Nidre', time: '6:55 PM' },
        { name: isRTL ? 'שחרית של יום כיפור (יום חמישי)' : language === 'fr' ? 'Shacharit YK (jeudi)' : 'Shacharit YK (Thursday)', time: '8:00 AM' },
        { name: t('schedule.mincha'), time: '4:00 PM' },
        { name: isRTL ? 'תפילת נעילה' : language === 'fr' ? 'Prière Neilah' : 'Neilah', time: '6:30 PM' },
        { name: isRTL ? 'תקיעת שופר וצאת היום הקדוש' : language === 'fr' ? 'Shofar et fin du jour saint' : 'Shofar & End of Holy Day', time: '7:42 PM' },
        { name: isRTL ? 'ערבית וברכת הלבנה' : language === 'fr' ? 'Arvit et Birkat Halevanah' : 'Arvit & Birkat Halevanah', time: 'After fast' },
      ],
    },
    {
      day: isRTL ? 'צום י״ז בתמוז' : language === 'fr' ? 'Jeûne 17 Tamouz' : 'Fast of 17 Tammuz',
      services: [
        { name: isRTL ? 'כניסת הצום' : language === 'fr' ? 'Début du jeûne' : 'Fast begins', time: '5:19 AM' },
        { name: t('schedule.shacharit'), time: '7:45 AM' },
        { name: t('schedule.mincha'), time: '7:45 PM' },
        { name: t('schedule.arvit'), time: '8:30 PM' },
        { name: isRTL ? 'סיום הצום' : language === 'fr' ? 'Fin du jeûne' : 'Fast ends', time: '8:43 PM' },
        { name: isRTL ? 'סעודה לאחר צאת הצום' : language === 'fr' ? 'Repas après le jeûne' : 'Meal after fast', time: 'After 8:43 PM' },
      ],
    },
  ];

  const renderTimeTable = (schedule: PrayerTime, index: number) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-primary-500"
    >
      <h3 className="text-2xl font-bold text-secondary-900 mb-4 flex items-center">
        <Calendar className="mr-2 text-primary-500" size={24} />
        {schedule.day}
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 px-4 text-secondary-700">
                {isRTL ? 'תפילה' : language === 'fr' ? 'Service' : 'Service'}
              </th>
              <th className="text-right py-3 px-4 text-secondary-700">
                {isRTL ? 'זמן' : language === 'fr' ? 'Heure' : 'Time'}
              </th>
            </tr>
          </thead>
          <tbody>
            {schedule.services.map((service, serviceIndex) => (
              <tr key={serviceIndex} className="border-b border-gray-100">
                <td className="py-3 px-4 text-secondary-800 flex items-center">
                  <Clock className="mr-2 text-primary-400" size={16} />
                  {service.name}
                </td>
                <td className="py-3 px-4 text-right font-medium text-secondary-900">
                  {service.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );

  return (
    <div className="pt-24">
      <div className="bg-secondary-900 text-white py-16 md:py-24">
        <Section>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t('schedule.title')}</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            {isRTL 
              ? 'הצטרפו אלינו לתפילות לאורך השבוע. כולם מוזמנים ללא קשר לרקע או היכרות עם התפילה היהודית.'
              : language === 'fr'
              ? 'Rejoignez-nous pour les services de prière tout au long de la semaine. Tous sont les bienvenus, quel que soit leur origine ou leur familiarité avec la prière juive.'
              : 'Join us for prayer services throughout the week. All are welcome regardless of background or familiarity with Jewish prayer.'}
          </p>
        </Section>
      </div>

      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {renderTimeTable(weekdaySchedule, 0)}
          {renderTimeTable(shabbatSchedule, 1)}
        </div>
        
        <div className="bg-secondary-50 p-6 rounded-lg border-l-4 border-primary-500 mb-12 flex">
          <AlertTriangle className="text-primary-500 mr-4 flex-shrink-0" size={24} />
          <div>
            <h3 className="font-bold text-secondary-900 mb-2">
              {isRTL ? 'הערה חשובה' : language === 'fr' ? 'Note importante' : 'Important Note'}
            </h3>
            <p className="text-secondary-700">
              {isRTL 
                ? 'זמני התפילות עשויים להשתנות בהתאם לעונות השנה וחגים מיוחדים. אנא בדקו את הלוח העדכני או צרו קשר עם בית הכנסת לקבלת המידע העדכני ביותר.'
                : language === 'fr'
                ? 'Les heures de prière peuvent varier selon les saisons et les fêtes spéciales. Veuillez vérifier l\'horaire mis à jour ou contacter la synagogue pour les informations les plus récentes.'
                : 'Prayer times may vary with seasons and special holidays. Please check the updated schedule or contact the synagogue for the most current information.'}
            </p>
          </div>
        </div>
        
        <h2 className="text-3xl font-serif font-bold mb-6 text-secondary-900">
          {t('schedule.holidays')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {holidaySchedule.map((schedule, index) => renderTimeTable(schedule, index + 2))}
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 bg-secondary-900 text-white p-8 rounded-lg"
        >
          <h3 className="text-2xl font-bold mb-4">
            {isRTL ? 'מידע נוסף' : language === 'fr' ? 'Informations supplémentaires' : 'Additional Information'}
          </h3>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>
              {isRTL 
                ? 'שיעורי תורה מתקיימים לפני תפילת מנחה בימי חול'
                : language === 'fr'
                ? 'Les cours de Torah ont lieu avant Mincha en semaine'
                : 'Torah classes are held before Mincha on weekdays'}
            </li>
            <li>
              {isRTL 
                ? 'קידוש קהילתי לאחר תפילת שחרית בשבת'
                : language === 'fr'
                ? 'Kiddush communautaire après les services du matin de Shabbat'
                : 'Community Kiddush following Shabbat morning services'}
            </li>
            <li>
              {isRTL 
                ? 'סעודה שלישית לפני תפילת מנחה בשבת'
                : language === 'fr'
                ? 'Seudah Shlishit avant Mincha le Shabbat'
                : 'Seudah Shlishit before Mincha on Shabbat'}
            </li>
            <li>
              {isRTL 
                ? 'תפילות בחגים בהתאם ללוח השנה היהודי'
                : language === 'fr'
                ? 'Services de fêtes selon le calendrier juif'
                : 'Holiday services according to the Jewish calendar'}
            </li>
          </ul>
        </motion.div>
      </Section>
    </div>
  );
};

export default SchedulePage;