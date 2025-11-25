import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Section from '../components/common/Section';
import Button from '../components/common/Button';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import type { Event, RegistrationFormData } from '../types';

const EventsPage: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [formData, setFormData] = useState<RegistrationFormData>({
    name: '',
    email: '',
    phone: '',
    guests: 1,
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Example upcoming events
  const events: Event[] = [
    {
      id: '1',
      title: isRTL ? 'ארוחת שישי בערב' : language === 'fr' ? 'Dîner du vendredi soir' : 'Friday Night Dinner',
      date: isRTL ? 'כל יום שישי' : language === 'fr' ? 'Chaque vendredi' : 'Every Friday',
      time: '8:00 PM',
      description: isRTL 
        ? 'הצטרפו אלינו לארוחת שבת מסורתית עם אוכל כשר טעים, שירים ודיונים מעוררי השראה.'
        : language === 'fr'
        ? 'Rejoignez-nous pour un dîner de Shabbat traditionnel avec de la nourriture casher délicieuse, des chants et des discussions inspirantes.'
        : 'Join us for a traditional Shabbat dinner with delicious kosher food, songs, and inspiring discussions.',
      image: 'https://images.pexels.com/photos/5858906/pexels-photo-5858906.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: '2',
      title: isRTL ? 'שיעור תורה שבועי' : language === 'fr' ? 'Cours de Torah hebdomadaire' : 'Weekly Torah Class',
      date: isRTL ? 'כל יום רביעי' : language === 'fr' ? 'Chaque mercredi' : 'Every Wednesday',
      time: '8:00 PM',
      description: isRTL 
        ? 'חקרו את פרשת השבוע עם הרב פינטו. פתוח לכל רמות הידע.'
        : language === 'fr'
        ? 'Explorez la portion hebdomadaire de la Torah avec le Rabbin Pinto. Ouvert à tous les niveaux de connaissance.'
        : 'Explore the weekly Torah portion with Rabbi Pinto. Open to all levels of knowledge.',
      image: 'https://images.pexels.com/photos/6156965/pexels-photo-6156965.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: '3',
      title: isRTL ? 'סדר פסח' : language === 'fr' ? 'Seder de Pâque' : 'Passover Seder',
      date: isRTL ? '13-14 באפריל, 2025' : language === 'fr' ? '13-14 avril 2025' : 'April 13-14, 2025',
      time: '8:00 PM',
      description: isRTL 
        ? 'סדר פסח קהילתי עם מנהגים מסורתיים, שירים וארוחה חגיגית.'
        : language === 'fr'
        ? 'Seder de Pâque communautaire avec des coutumes traditionnelles, des chants et un repas festif.'
        : 'Community Passover Seder with traditional customs, songs, and festive meal.',
      image: 'https://images.pexels.com/photos/6157049/pexels-photo-6157049.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: '4',
      title: isRTL ? 'סדנת אפיית חלה' : language === 'fr' ? 'Atelier de cuisson de challah' : 'Challah Baking Workshop',
      date: isRTL ? 'יום חמישי הראשון בכל חודש' : language === 'fr' ? 'Premier jeudi de chaque mois' : 'First Thursday of each month',
      time: '7:00 PM',
      description: isRTL 
        ? 'למדו לאפות לחם חלה מסורתי לשבת בסדנה מעשית זו.'
        : language === 'fr'
        ? 'Apprenez à cuire du pain challah traditionnel pour le Shabbat dans cet atelier pratique.'
        : 'Learn to bake traditional challah bread for Shabbat in this hands-on workshop.',
      image: 'https://images.pexels.com/photos/6157305/pexels-photo-6157305.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: '5',
      title: isRTL ? 'חגיגת פורים' : language === 'fr' ? 'Célébration de Pourim' : 'Purim Celebration',
      date: isRTL ? '4 במרץ, 2025' : language === 'fr' ? '4 mars 2025' : 'March 4, 2025',
      time: '6:30 PM',
      description: isRTL 
        ? 'קריאת מגילה, תחרות תחפושות וארוחה חגיגית לחגיגת פורים.'
        : language === 'fr'
        ? 'Lecture de la Megillah, concours de costumes et repas festif pour célébrer Pourim.'
        : 'Megillah reading, costume contest, and festive meal to celebrate Purim.',
      image: 'https://images.pexels.com/photos/7144362/pexels-photo-7144362.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      id: '6',
      title: isRTL ? 'שיעור עברית' : language === 'fr' ? 'Cours d\'hébreu' : 'Hebrew Language Class',
      date: isRTL ? 'כל יום שני' : language === 'fr' ? 'Chaque lundi' : 'Every Monday',
      time: '7:00 PM',
      description: isRTL 
        ? 'למדו לקרוא ולדבר עברית עם המורה המנוסה שלנו.'
        : language === 'fr'
        ? 'Apprenez à lire et parler l\'hébreu avec notre professeur expérimenté.'
        : 'Learn to read and speak Hebrew with our experienced teacher.',
      image: 'https://images.pexels.com/photos/6150432/pexels-photo-6150432.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const handleRegisterClick = (event: Event) => {
    setSelectedEvent(event);
    setShowRegistrationForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, you would send this data to your server
    console.log('Registration submitted:', { event: selectedEvent, ...formData });
    setFormSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      guests: 1,
      message: '',
    });
    setFormSubmitted(false);
    setShowRegistrationForm(false);
    setSelectedEvent(null);
  };

  return (
    <div className="pt-24">
      <div className="bg-secondary-900 text-white py-16 md:py-24">
        <Section>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t('events.title')}</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            {isRTL 
              ? 'הצטרפו אלינו למגוון אירועים לאורך השנה, מחגיגות שבת וחג ועד תוכניות חינוכיות ומפגשי קהילה.'
              : language === 'fr'
              ? 'Rejoignez-nous pour une variété d\'événements tout au long de l\'année, des célébrations de Shabbat et de fêtes aux programmes éducatifs et aux rassemblements communautaires.'
              : 'Join us for a variety of events throughout the year, from Shabbat and holiday celebrations to educational programs and community gatherings.'}
          </p>
        </Section>
      </div>

      {showRegistrationForm && (
        <Section className="bg-white">
          {formSubmitted ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-8 text-center max-w-2xl mx-auto"
            >
              <h3 className="text-2xl font-bold mb-4">{t('events.registrationForm.success')}</h3>
              <p className="mb-6">
                {isRTL 
                  ? `נרשמת בהצלחה ל"${selectedEvent?.title}". פרטים נוספים ישלחו לדוא"ל שלך.`
                  : language === 'fr'
                  ? `Vous vous êtes inscrit avec succès à "${selectedEvent?.title}". Des détails supplémentaires seront envoyés à votre e-mail.`
                  : `You have successfully registered for "${selectedEvent?.title}". Additional details will be sent to your email.`}
              </p>
              <Button onClick={resetForm} variant="primary">
                {isRTL ? 'חזור לאירועים' : language === 'fr' ? 'Retour aux événements' : 'Return to Events'}
              </Button>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto"
            >
              <button 
                onClick={() => setShowRegistrationForm(false)}
                className="text-secondary-500 hover:text-secondary-700 mb-4"
              >
                ← {isRTL ? 'חזרה לאירועים' : language === 'fr' ? 'Retour aux événements' : 'Back to Events'}
              </button>
              
              <h2 className="text-2xl font-bold text-secondary-900 mb-2">
                {selectedEvent?.title}
              </h2>
              
              <div className="flex items-center text-secondary-600 mb-1">
                <Calendar className="mr-2" size={18} />
                <span>{selectedEvent?.date}</span>
              </div>
              
              <div className="flex items-center text-secondary-600 mb-4">
                <Clock className="mr-2" size={18} />
                <span>{selectedEvent?.time}</span>
              </div>
              
              <h3 className="text-xl font-bold text-secondary-900 mt-6 mb-4">
                {t('events.registrationForm.title')}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block mb-1 font-medium text-secondary-800">
                    {t('events.registrationForm.name')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block mb-1 font-medium text-secondary-800">
                    {t('events.registrationForm.email')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block mb-1 font-medium text-secondary-800">
                    {t('events.registrationForm.phone')}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="guests" className="block mb-1 font-medium text-secondary-800">
                    {t('events.registrationForm.guests')}
                  </label>
                  <input
                    type="number"
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    min="1"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block mb-1 font-medium text-secondary-800">
                    {t('events.registrationForm.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
                
                <Button type="submit" variant="primary" className="w-full">
                  {t('events.registrationForm.submit')}
                </Button>
              </form>
            </motion.div>
          )}
        </Section>
      )}

      {!showRegistrationForm && (
        <Section className="bg-white">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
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
                  <Button 
                    variant="primary" 
                    size="sm"
                    onClick={() => handleRegisterClick(event)}
                    className="mt-auto"
                  >
                    {t('events.registerForEvent')}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
};

export default EventsPage;