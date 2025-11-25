import React from 'react';
import { useTranslation } from 'react-i18next';
import Section from '../common/Section';
import Button from '../common/Button';
import { Calendar, Clock, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const Events: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();

  const shabbatMeals = {
    title: isRTL ? 'סעודות שבת' : language === 'fr' ? 'Repas de Shabbat' : 'Shabbat Meals',
    description: isRTL 
      ? 'חברים יקרים, שימו לב – ההרשמה לסעודות השבת נסגרת בכל שבוע ביום רביעי בצהריים. העלות המסובסדת: 30 דולר לאדם. התשלום מתבצע בכרטיס אשראי או באמצעות Zelle – קישור לתשלום נמצא בטופס ההרשמה. הסעודה כוללת מגוון סלטים, דגים עשירים וקינוחים טעימים. נשמח לראות אתכם איתנו בשולחן השבת!'
      : language === 'fr' 
      ? 'Chers amis, veuillez noter que l\'inscription aux repas de Shabbat se ferme chaque mercredi à midi. Le coût subventionné est de 30 $ par personne. Le paiement peut être effectué par carte de crédit ou via Zelle - le lien de paiement est disponible dans le formulaire d\'inscription. Le repas comprend une variété de salades, des plats de poisson riches et de délicieux desserts. Nous avons hâte de vous voir à notre table de Shabbat !'
      : 'Dear friends, please note – registration for Shabbat meals closes every Wednesday at noon. The subsidized cost is $30 per person. Payment can be made by credit card or Zelle – payment link is available in the registration form. The meal includes a variety of salads, rich fish dishes, and delicious desserts. We look forward to seeing you at our Shabbat table!',
    image: 'https://i.postimg.cc/L8xqFvb8/235985.jpg',
    formUrl: 'https://www.paypal.com/ncp/payment/7Z9A5XHTJBUPU'
  };

  // Updated events with corrected dates and times
  const events = [
    {
      id: '1',
      title: isRTL ? 'צום י״ז בתמוז' : language === 'fr' ? 'Jeûne du 17 Tamouz' : 'Fast of Tammuz 17',
      date: isRTL ? 'י״ג בתמוז תשפ״ה - 13/07/25' : language === 'fr' ? '13 juillet 2025' : 'July 13, 2025',
      time: isRTL ? 'תחילת הצום: 05:19 | סיום הצום: 20:43' : language === 'fr' ? 'Début: 5:19 | Fin: 20:43' : 'Fast begins: 5:19 AM | Ends: 8:43 PM',
      description: isRTL 
        ? 'תפילת שחרית 7:45, מנחה 19:45, ערבית 20:30. סעודה לאחר צאת הצום'
        : language === 'fr'
        ? 'Shacharit 7:45, Mincha 19:45, Arvit 20:30. Repas après la fin du jeûne'
        : 'Shacharit 7:45 AM, Mincha 7:45 PM, Arvit 8:30 PM. Meal after fast ends',
      image: 'https://i.postimg.cc/MKjqt5yQ/yyy1-1.jpg'
    },
    {
      id: '2',
      title: isRTL ? 'תשעה באב' : language === 'fr' ? 'Tisha B\'Av' : 'Tisha B\'Av',
      date: isRTL ? 'ט׳ באב תשפ״ה' : language === 'fr' ? '3 août 2025' : 'August 3, 2025',
      time: isRTL ? 'תחילת הצום: 19:45' : language === 'fr' ? 'Début du jeûne: 19:45' : 'Fast begins: 7:45 PM',
      description: isRTL 
        ? 'קריאת מגילת איכה, קינות, ושיעורים מיוחדים'
        : language === 'fr'
        ? 'Lecture d\'Eicha, Kinot, et cours spéciaux'
        : 'Reading of Eicha, Kinot, and special classes',
      image: 'https://i.postimg.cc/RhYChbwM/images-28.jpg'
    },
    {
      id: '3',
      title: isRTL ? 'ראש השנה תשפ״ו' : language === 'fr' ? 'Rosh Hashanah 5786' : 'Rosh Hashanah 5786',
      date: isRTL ? 'א׳-ב׳ בתשרי תשפ״ו' : language === 'fr' ? '23-24 septembre 2025' : 'September 23-24, 2025',
      time: isRTL ? 'יום א׳: מנחה 18:50, שחרית 8:30, תקיעת שופר 10:15' : language === 'fr' ? 'Jour 1: Mincha 18:50, Shacharit 8:30, Shofar 10:15' : 'Day 1: Mincha 6:50 PM, Shacharit 8:30 AM, Shofar 10:15 AM',
      description: isRTL 
        ? 'תפילות חגיגיות, תקיעת שופר, וסעודות חג מסורתיות'
        : language === 'fr'
        ? 'Prières festives, sonnerie du shofar, et repas de fête traditionnels'
        : 'Festive prayers, shofar blowing, and traditional holiday meals',
      image: 'https://i.postimg.cc/RZ59YtRb/images-29.jpg',
      button: {
        label: isRTL ? 'ההרשמה תיפתח בקרוב' : language === 'fr' ? 'Inscription bientôt disponible' : 'Registration Opening Soon',
        disabled: true
      }
    },
    {
      id: '4',
      title: isRTL ? 'יום כיפור תשפ״ו' : language === 'fr' ? 'Yom Kippour 5786' : 'Yom Kippur 5786',
      date: isRTL ? 'י׳ בתשרי תשפ״ו' : language === 'fr' ? '2 octobre 2025' : 'October 2, 2025',
      time: isRTL ? 'כל נדרי: 18:55, שחרית: 8:00, נעילה: 18:30' : language === 'fr' ? 'Kol Nidre: 18:55, Shacharit: 8:00, Neilah: 18:30' : 'Kol Nidre: 6:55 PM, Shacharit: 8:00 AM, Neilah: 6:30 PM',
      description: isRTL 
        ? 'כל נדרי, שחרית, יזכור, מוסף, מנחה ונעילה. תקיעת שופר וצאת היום הקדוש 19:42'
        : language === 'fr'
        ? 'Kol Nidre, Shacharit, Yizkor, Musaf, Mincha et Neilah. Shofar et fin du jour saint 19:42'
        : 'Kol Nidre, Shacharit, Yizkor, Musaf, Mincha, and Neilah. Shofar and end of holy day 7:42 PM',
      image: 'https://i.postimg.cc/wB9zqdnX/machzor-shofar-b.jpg'
    }
  ];

  const ShabbatMealCard = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden col-span-1 md:col-span-2"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 h-full">
        <div className="h-48 md:h-full overflow-hidden">
          <img 
            src={shabbatMeals.image} 
            alt={shabbatMeals.title} 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
        <div className="p-6 flex flex-col">
          <h3 className="text-2xl font-bold text-secondary-900 mb-4">{shabbatMeals.title}</h3>
          <p className="text-secondary-700 mb-6 flex-grow">{shabbatMeals.description}</p>
          <a 
            href={shabbatMeals.formUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <Button variant="primary" size="lg" className="w-full">
              {isRTL ? 'הרשמה לסעודות שבת' : language === 'fr' ? 'Inscription aux repas de Shabbat' : 'Register for Shabbat Meals'}
              <ExternalLink className={`w-4 h-4 ${isRTL ? 'mr-2' : 'ml-2'}`} />
            </Button>
          </a>
        </div>
      </div>
    </motion.div>
  );

  const EventCard = (event: any, index: number) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col h-full"
    >
      <div className="h-48 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-secondary-900 mb-2">{event.title}</h3>
        <div className="flex items-center text-sm text-secondary-600 mb-1">
          <Calendar className="mr-2" size={16} />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center text-sm text-secondary-600 mb-4">
          <Clock className="mr-2" size={16} />
          <span>{event.time}</span>
        </div>
        <p className="text-secondary-700 mb-6 flex-grow">{event.description}</p>
        {event.button && (
          <Button
            variant="primary"
            size="sm"
            disabled={event.button.disabled}
            className="w-full"
          >
            {event.button.label}
          </Button>
        )}
      </div>
    </motion.div>
  );

  return (
    <Section
      id="events"
      title={t('events.title')}
      className="bg-secondary-50"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ShabbatMealCard />
        {events.map((event, index) => (
          <React.Fragment key={event.id}>
            {EventCard(event, index)}
          </React.Fragment>
        ))}
      </div>
    </Section>
  );
};

export default Events;