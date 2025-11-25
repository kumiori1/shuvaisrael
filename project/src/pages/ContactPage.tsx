import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Section from '../components/common/Section';
import Button from '../components/common/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const ContactPage: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="pt-24">
      <div className="bg-secondary-900 text-white py-16 md:py-24">
        <Section>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t('contact.title')}</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            {t('contact.subtitle')}
          </p>
        </Section>
      </div>

      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h2 className="text-2xl font-bold text-secondary-900 mb-6">
              {isRTL ? 'פרטי קשר' : language === 'fr' ? 'Entrer en contact' : 'Get in Touch'}
            </h2>
            
            <div className="flex items-start">
              <div className="bg-primary-500 p-3 rounded-lg mr-4">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-secondary-900 mb-1">
                  {t('contact.address')}
                </h3>
                <p className="text-secondary-700">{t('common.address')}</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-primary-500 p-3 rounded-lg mr-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-secondary-900 mb-1">
                  {t('contact.phone')}
                </h3>
                <p className="text-secondary-700">+1 (786) 968-4801</p>
                <p className="text-secondary-700 text-sm">
                  {isRTL ? 'הרב מיכאל חדד:' : language === 'fr' ? 'Rabbin Michael Hadad:' : 'Rabbi Michael Hadad:'} +1 (559) 699-1579
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-primary-500 p-3 rounded-lg mr-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-secondary-900 mb-1">
                  {t('contact.email')}
                </h3>
                <p className="text-secondary-700">shuvaisraelsunnyisles@gmail.com</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-primary-500 p-3 rounded-lg mr-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-secondary-900 mb-1">
                  {isRTL ? 'שעות פעילות' : language === 'fr' ? 'Heures d\'ouverture' : 'Office Hours'}
                </h3>
                <p className="text-secondary-700">
                  {isRTL 
                    ? 'ראשון - חמישי: 9:00 - 17:00'
                    : language === 'fr'
                    ? 'Dimanche - Jeudi: 9h00 - 17h00'
                    : 'Sunday - Thursday: 9:00 AM - 5:00 PM'}
                </p>
                <p className="text-secondary-700">
                  {isRTL 
                    ? 'שישי: 9:00 - 13:00'
                    : language === 'fr'
                    ? 'Vendredi: 9h00 - 13h00'
                    : 'Friday: 9:00 AM - 1:00 PM'}
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {formSubmitted ? (
              <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">{t('contact.success')}</h3>
                <p className="mb-4">
                  {isRTL 
                    ? 'נחזור אליך בהקדם האפשרי.'
                    : language === 'fr'
                    ? 'Nous vous répondrons dès que possible.'
                    : "We'll get back to you as soon as possible."}
                </p>
                <Button onClick={() => setFormSubmitted(false)} variant="primary">
                  {isRTL ? 'שלח הודעה נוספת' : language === 'fr' ? 'Envoyer un autre message' : 'Send Another Message'}
                </Button>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-primary-500">
                <h2 className="text-2xl font-bold text-secondary-900 mb-6">
                  {isRTL ? 'שלח לנו הודעה' : language === 'fr' ? 'Envoyez-nous un message' : 'Send Us a Message'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block mb-2 font-medium text-secondary-800">
                      {t('contact.formName')}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block mb-2 font-medium text-secondary-800">
                      {t('contact.formEmail')}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block mb-2 font-medium text-secondary-800">
                      {t('contact.formSubject')}
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block mb-2 font-medium text-secondary-800">
                      {t('contact.formMessage')}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                  
                  <Button type="submit" variant="primary" className="w-full">
                    {t('contact.formSubmit')}
                  </Button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </Section>
      
      <Section className="bg-secondary-50">
        <h2 className="text-3xl font-serif font-bold mb-6 text-center text-secondary-900">
          {isRTL ? 'המיקום שלנו' : language === 'fr' ? 'Notre emplacement' : 'Our Location'}
        </h2>
        
        <div className="rounded-lg overflow-hidden shadow-xl h-[500px] w-full">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3585.5640760233933!2d-80.12486102394761!3d25.93824147857731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9add4b4ac6a85%3A0x43795e58f5b6358!2s252%20Sunny%20Isles%20Blvd%2C%20Sunny%20Isles%20Beach%2C%20FL%2033160!5e0!3m2!1sen!2sus!4v1749045706189!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Synagogue Location"
          ></iframe>
        </div>
      </Section>
    </div>
  );
};

export default ContactPage;