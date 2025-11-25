import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Container from '../common/Container';
import Button from '../common/Button';
import { useLanguage } from '../../context/LanguageContext';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary-900 text-white pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Synagogue Information */}
          <div>
            <img
              src="https://i.postimg.cc/nhHpHqPn/3.png"
              alt="Shuva Israel"
              className="h-20 mb-4"
            />
            <p className="text-gray-300 mb-4">
              {isRTL 
                ? 'בית הכנסת שובה ישראל בסאני איילס ביץ׳, פלורידה, הוא מרכז קהילה יהודית תוסס המוקדש לתפילה, לימוד תורה ומעשי חסד.'
                : language === 'fr'
                ? 'La synagogue Shuva Israel à Sunny Isles Beach, en Floride, est un centre communautaire juif dynamique dédié à la prière, à l\'étude de la Torah et aux actes de bonté.'
                : 'Shuva Israel Synagogue in Sunny Isles Beach, Florida, is a vibrant Jewish community center dedicated to prayer, Torah study, and acts of kindness.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-primary-400 text-lg font-bold mb-4">
              {isRTL ? 'קישורים מהירים' : language === 'fr' ? 'Liens rapides' : 'Quick Links'}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary-400 transition-colors">
                  {t('navigation.home')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-primary-400 transition-colors">
                  {t('navigation.about')}
                </Link>
              </li>
              <li>
                <Link to="/schedule" className="text-gray-300 hover:text-primary-400 transition-colors">
                  {t('navigation.schedule')}
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-300 hover:text-primary-400 transition-colors">
                  {t('navigation.events')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-primary-400 transition-colors">
                  {t('navigation.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Prayer Times */}
          <div>
            <h3 className="text-primary-400 text-lg font-bold mb-4">
              {isRTL ? 'זמני תפילה' : language === 'fr' ? 'Horaires de prière' : 'Prayer Times'}
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <Clock className="w-5 h-5 text-primary-400 mt-1 mr-2" />
                <div>
                  <span className="text-white font-medium">{t('schedule.shacharit')}:</span>
                  <p className="text-gray-300">
                    {isRTL ? 'יום ראשון: 8:00' : language === 'fr' ? 'Dimanche: 8:00' : '8:00 AM (Sunday)'}
                  </p>
                  <p className="text-gray-300">
                    {isRTL ? 'שני - חמישי: 7:45' : language === 'fr' ? 'Lun-Jeu: 7:45' : '7:45 AM (Mon-Thu)'}
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 text-primary-400 mt-1 mr-2" />
                <div>
                  <span className="text-white font-medium">{t('schedule.mincha')}:</span>
                  <p className="text-gray-300">7:00 PM</p>
                </div>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 text-primary-400 mt-1 mr-2" />
                <div>
                  <span className="text-white font-medium">{t('schedule.arvit')}:</span>
                  <p className="text-gray-300">7:45 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-primary-400 text-lg font-bold mb-4">
              {t('contact.title')}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-primary-400 mt-1 mr-2" />
                <span className="text-gray-300">{t('common.address')}</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-primary-400 mt-1 mr-2" />
                <div>
                  <p className="text-gray-300">+1 (786) 968-4801</p>
                  <p className="text-gray-300 text-sm">
                    {isRTL ? 'הרב מיכאל חדד:' : language === 'fr' ? 'Rabbin Michael Hadad:' : 'Rabbi Michael Hadad:'} +1 (559) 699-1579
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 text-primary-400 mt-1 mr-2" />
                <span className="text-gray-300">shuvaisraelsunnyisles@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Support Us Button - Prominent Section */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              {isRTL ? 'תמכו בקהילה שלנו' : language === 'fr' ? 'Soutenez notre communauté' : 'Support Our Community'}
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              {isRTL 
                ? 'תרומתכם מסייעת לנו להמשיך בפעילות הקהילתית ובשירותי בית הכנסת'
                : language === 'fr'
                ? 'Votre don nous aide à maintenir nos activités communautaires et les services de la synagogue'
                : 'Your donation helps us maintain our community activities and synagogue services'}
            </p>
            <a 
              href="https://www.paypal.com/ncp/payment/TE45M9VL6WJ3W" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="primary" size="lg" className="bg-primary-500 hover:bg-primary-600 shadow-lg">
                {isRTL ? 'תמוך בנו' : language === 'fr' ? 'Nous soutenir' : 'Support Us'}
              </Button>
            </a>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />

        <div className="text-center text-gray-400 text-sm">
          <p>
            &copy; {currentYear} {t('common.synagogue')}. {t('footer.rights')}
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;