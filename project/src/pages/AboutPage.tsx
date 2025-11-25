import React from 'react';
import { useTranslation } from 'react-i18next';
import Section from '../components/common/Section';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const AboutPage: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();

  return (
    <div className="pt-24">
      <div className="bg-secondary-900 text-white py-16 md:py-24">
        <Section>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t('about.title')}</h1>
          <p className="text-xl text-gray-300 max-w-3xl">{t('about.vision')}</p>
        </Section>
      </div>

      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-serif font-bold mb-6 text-secondary-900">
              {t('common.synagogue')}
            </h2>
            <p className="text-secondary-700 mb-4">
              {t('about.synagogueDescription')}
            </p>
            <p className="text-secondary-700 mb-4">
              {isRTL 
                ? 'בית הכנסת שלנו מציע תפילות יומיות, שיעורי תורה שבועיים, סעודות שבת וחג, ואירועי קהילה שונים לאורך השנה. אנו שואפים ליצור סביבה חמה ומכילה שבה כל יהודי, ללא קשר לרקע או השתייכות, יכול להרגיש מוזמן ומחובר למורשתו.'
                : language === 'fr'
                ? 'Notre synagogue offre des services de prière quotidiens, des cours de Torah hebdomadaires, des repas de Shabbat et de fêtes, et divers événements communautaires tout au long de l\'année. Nous nous efforçons de créer un environnement chaleureux et inclusif où chaque Juif, quel que soit son origine ou son affiliation, peut se sentir le bienvenu et connecté à son héritage.'
                : 'Our synagogue offers daily prayer services, weekly Torah classes, Shabbat and holiday meals, and various community events throughout the year. We strive to create a warm and inclusive environment where every Jew, regardless of background or affiliation, can feel welcome and connected to their heritage.'}
            </p>
            <p className="text-secondary-700">
              {isRTL 
                ? 'בית הכנסת כולל בית מקדש יפה, אולם חברתי לאירועים, ספרייה של טקסטים יהודיים, וכיתות לתוכניות חינוכיות. הדלתות שלנו תמיד פתוחות למבקרים וחברים חדשים.'
                : language === 'fr'
                ? 'La synagogue comprend un beau sanctuaire, une salle sociale pour les événements, une bibliothèque de textes juifs et des salles de classe pour les programmes éducatifs. Nos portes sont toujours ouvertes aux visiteurs et aux nouveaux membres.'
                : 'The synagogue features a beautiful sanctuary, social hall for events, library of Jewish texts, and classrooms for educational programs. Our doors are always open to visitors and new members.'}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <img 
                src="https://images.pexels.com/photos/5499730/pexels-photo-5499730.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Synagogue Interior" 
                className="rounded-lg w-full h-full object-cover shadow-md"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-8"
            >
              <img 
                src="https://images.pexels.com/photos/6156997/pexels-photo-6156997.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Torah Scrolls" 
                className="rounded-lg w-full h-full object-cover shadow-md"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-0 lg:-mt-8"
            >
              <img 
                src="https://images.pexels.com/photos/6156963/pexels-photo-6156963.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Shabbat Candles" 
                className="rounded-lg w-full h-full object-cover shadow-md"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <img 
                src="https://images.pexels.com/photos/5998512/pexels-photo-5998512.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Community Gathering" 
                className="rounded-lg w-full h-full object-cover shadow-md"
              />
            </motion.div>
          </div>
        </div>
      </Section>
      
      <Section className="bg-secondary-50">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <img 
              src="https://images.pexels.com/photos/6156365/pexels-photo-6156365.jpeg?auto=compress&cs=tinysrgb&w=800" 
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
            <h2 className="text-3xl font-serif font-bold mb-4 text-secondary-900">
              {t('about.rabbiTitle')}
            </h2>
            
            <h3 className="text-2xl font-medium text-primary-500 mb-4">
              {t('about.rabbiName')}
            </h3>
            
            <div className="space-y-4 text-secondary-700">
              <p>{t('about.rabbiDescription')}</p>
              <p>
                {isRTL 
                  ? 'הרב פינטו ידוע בתובנותיו העמוקות במיסטיקה יהודית וביכולתו להתחבר ליהודים מכל תחומי החיים. הוראותיו משלבות חכמה ספרדית מסורתית עם רלוונטיות עכשווית, והופכות את התורה לנגישה ומשמעותית לכולם.'
                  : language === 'fr'
                  ? 'Le Rabbi Pinto est connu pour ses insights profonds dans la mystique juive et sa capacité à se connecter avec les Juifs de tous horizons. Ses enseignements combinent la sagesse séfarade traditionnelle avec une pertinence contemporaine, rendant la Torah accessible et significative pour tous.'
                  : 'Rabbi Pinto is known for his profound insights into Jewish mysticism and his ability to connect with Jews from all walks of life. His teachings combine traditional Sephardic wisdom with contemporary relevance, making Torah accessible and meaningful to all.'}
              </p>
              <p>
                {isRTL 
                  ? 'תחת הנהגתו, שובה ישראל צמח למרכז קהילתי תוסס המשמש לא רק כמקום תפילה אלא גם כמוקד לחינוך יהודי, חגיגות והסברה.'
                  : language === 'fr'
                  ? 'Sous sa direction, Shuva Israel a grandi pour devenir un centre communautaire dynamique qui sert non seulement de lieu de prière mais aussi de centre pour l\'éducation juive, les célébrations et la sensibilisation.'
                  : 'Under his leadership, Shuva Israel has grown into a vibrant community center that serves not only as a place of prayer but also as a hub for Jewish education, celebration, and outreach.'}
              </p>
              <p>
                {isRTL 
                  ? 'הרב זמין לייעוץ פרטי לפי תיאום מראש, ומציע הדרכה בעניינים אישיים, רוחניים ומשפחתיים.'
                  : language === 'fr'
                  ? 'Le Rabbin est disponible pour des consultations privées sur rendez-vous, offrant des conseils sur les questions personnelles, spirituelles et familiales.'
                  : 'The Rabbi is available for private consultations by appointment, offering guidance on personal, spiritual, and family matters.'}
              </p>
            </div>
          </motion.div>
        </div>
      </Section>
      
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold mb-6 text-center text-secondary-900">
            {isRTL ? 'החזון שלנו' : language === 'fr' ? 'Notre vision' : 'Our Vision'}
          </h2>
          
          <p className="text-xl text-center text-secondary-700 mb-10">
            {t('about.vision')}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-secondary-50 p-6 rounded-lg text-center"
            >
              <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-2">
                {isRTL ? 'תפילה' : language === 'fr' ? 'Prière' : 'Prayer'}
              </h3>
              <p className="text-secondary-700">
                {isRTL 
                  ? 'יצירת מרחב קדוש לחיבור משמעותי לאלוהים באמצעות תפילות מסורתיות.'
                  : language === 'fr'
                  ? 'Créer un espace sacré pour une connexion significative avec Dieu à travers les services de prière traditionnels.'
                  : 'Creating a sacred space for meaningful connection to God through traditional prayer services.'}
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-secondary-50 p-6 rounded-lg text-center"
            >
              <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-2">
                {isRTL ? 'לימוד' : language === 'fr' ? 'Apprentissage' : 'Learning'}
              </h3>
              <p className="text-secondary-700">
                {isRTL 
                  ? 'הצעת שיעורי תורה מעניינים ותוכניות חינוכיות לכל הגילאים והרקעים.'
                  : language === 'fr'
                  ? 'Offrir des cours de Torah engageants et des programmes éducatifs pour tous les âges et origines.'
                  : 'Offering engaging Torah classes and educational programs for all ages and backgrounds.'}
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-secondary-50 p-6 rounded-lg text-center"
            >
              <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary-900 mb-2">
                {isRTL ? 'קהילה' : language === 'fr' ? 'Communauté' : 'Community'}
              </h3>
              <p className="text-secondary-700">
                {isRTL 
                  ? 'בניית קהילה תומכת שבה ערכים יהודיים של חסד ואחריות הדדית פורחים.'
                  : language === 'fr'
                  ? 'Construire une communauté solidaire où les valeurs juives de bonté et de responsabilité mutuelle prospèrent.'
                  : 'Building a supportive community where Jewish values of kindness and mutual responsibility thrive.'}
              </p>
            </motion.div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default AboutPage;