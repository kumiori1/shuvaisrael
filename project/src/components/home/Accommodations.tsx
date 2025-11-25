import React from 'react';
import { useTranslation } from 'react-i18next';
import Section from '../common/Section';
import { MapPin, ExternalLink, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

const Accommodations: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL, language } = useLanguage();

  const hotels = [
    {
      name: 'Newport Beachside Resort',
      walkingTime: isRTL ? '2 דקות' : language === 'fr' ? '2 minutes' : '2 minutes',
      distance: '0.1 miles',
      address: '16701 Collins Ave, Sunny Isles Beach, FL 33160',
      bookingUrl: 'https://www.booking.com/hotel/us/new-port-beachside-and-resort.html?aid=311088&label=new-port-beachside-and-resort-7fG8lUCFEt5NnYPrJh1mFwS392981011628%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-316693377492%3Alp9011934%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbbZAlxiWh21nxNbr91JuRM&sid=38757007fb01242fb01eeb6bb0f76fe6&dest_id=20023182&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1749045001&srpvid=67976141daec0d23&type=total&ucfs=1&',
    },
    {
      name: 'Sunny Isles Beach Apartment',
      walkingTime: isRTL ? '5 דקות' : language === 'fr' ? '5 minutes' : '5 minutes',
      distance: '0.3 miles',
      address: 'Near Synagogue, Sunny Isles Beach, FL',
      bookingUrl: 'https://maps.app.goo.gl/bVijibSN5WgkSaBRA?g_st=awb',
    },
    {
      name: 'Residence Inn by Marriott Miami Sunny Isles Beach',
      walkingTime: isRTL ? '15 דקות' : language === 'fr' ? '15 minutes' : '15 minutes',
      distance: '0.7 miles',
      address: '17700 Collins Ave, Sunny Isles Beach, FL 33160',
      bookingUrl: 'https://www.booking.com/hotel/us/residence-inn-miami-sunny-isles-beach.html?label=gog235jc-1DCAso7AFCJXJlc2lkZW5jZS1pbm4tbWlhbWktc3VubnktaXNsZXMtYmVhY2hIM1gDaI4CiAEBmAExuAEHyAEM2AED6AEB-AECiAIBqAIDuALInoHCBsACAdICJDc4MzM0YTA3LTE2YWQtNGYyMy1iY2Q0LTYzZjg4ZjNkZjQ2N9gCBOACAQ&sid=38757007fb01242fb01eeb6bb0f76fe6&aid=356980&ucfs=1&arphpl=1&dest_id=20023182&dest_type=city&group_adults=2&req_adults=2&no_rooms=1&group_children=0&req_children=0&hpos=1&hapos=1&sr_order=popularity&srpvid=2816616447b6053a&srepoch=1749045071&from=searchresults',
    },
    {
      name: 'DoubleTree Resort and Spa by Hilton Ocean Point-N Miami Beach',
      walkingTime: isRTL ? '15 דקות' : language === 'fr' ? '15 minutes' : '15 minutes',
      distance: '0.7 miles',
      address: '17375 Collins Ave, Sunny Isles Beach, FL 33160',
      bookingUrl: 'https://www.booking.com/hotel/us/doubletree-ocean-point-resort-spa-miami-beach-north.html?label=New_Hebrew_HE_5226383545-ItWUUzLESCk3IgjK6vzCHAS637818830787%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atidsa-64415224945%3Alp9011934%3Ali%3Adec%3Adm%3Aag5226383545%3Acmp108542185&sid=38757007fb01242fb01eeb6bb0f76fe6&gclid=CjwKCAjw3f_BBhAPEiwAaA3K5CPZ2FQktKZnhwovxZPvclFCjBPDwGCwM0J18GVtQVENi_PgTG4NiBoCuGYQAvD_BwE&aid=318615&ucfs=1&arphpl=1&dest_id=20023182&dest_type=city&group_adults=2&req_adults=2&no_rooms=1&group_children=0&req_children=0&hpos=1&hapos=1&sr_order=popularity&srpvid=a87e6172e07a0800&srepoch=1749045098&from_sustainable_property_sr=1&from=searchresults',
    },
    {
      name: 'Sole On the Ocean',
      walkingTime: isRTL ? '20 דקות' : language === 'fr' ? '20 minutes' : '20 minutes',
      distance: '1.0 miles',
      address: '17315 Collins Ave, Sunny Isles Beach, FL 33160',
      bookingUrl: 'https://www.booking.com/hotel/us/sole-on-the-ocean.html?aid=311088&label=sole-on-the-ocean-rl6TyajIBCxC9FCuX9Z8PAS392981011625%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-24493985502%3Alp9011934%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbbZAlxiWh21nxNbr91JuRM&sid=38757007fb01242fb01eeb6bb0f76fe6&dest_id=20023182&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1749045120&srpvid=d2b9617d5e5a08ad&type=total&ucfs=1&',
    },
    {
      name: 'Trump International Beach Resort',
      walkingTime: isRTL ? '25 דקות' : language === 'fr' ? '25 minutes' : '25 minutes',
      distance: '1.2 miles',
      address: '18001 Collins Ave, Sunny Isles Beach, FL 33160',
      bookingUrl: 'https://www.booking.com/hotel/us/trump-international-beach-resort.html?aid=311088&label=trump-international-beach-resort-mJ6DVt0qzn6J5BH1lugt2AS162182583299%3Apl%3Ata%3Ap1%3Ap21%2C093%2C000%3Aac%3Aap%3Aneg%3Afi%3Atikwd-45129506339%3Alp9011934%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbbZAlxiWh21nxNbr91JuRM&sid=38757007fb01242fb01eeb6bb0f76fe6&dest_id=20023182&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1749045150&srpvid=eeac618c275e03d2&type=total&ucfs=1&',
    },
    {
      name: 'Acqualina Resort & Residences',
      walkingTime: isRTL ? '25 דקות' : language === 'fr' ? '25 minutes' : '25 minutes',
      distance: '1.2 miles',
      address: '17875 Collins Ave, Sunny Isles Beach, FL 33160',
      bookingUrl: 'https://www.booking.com/hotel/us/acqualina-resort-spa-on-the-beach.html?aid=311088&label=acqualina-resort-spa-on-the-beach-K%2AzGwutcuT669R_hSFuTmgS183135062319%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-52368792707%3Alp9011934%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbbZAlxiWh21nxNbr91JuRM&sid=38757007fb01242fb01eeb6bb0f76fe6&dest_id=20023182&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1749045178&srpvid=4e3b619adc6f0573&type=total&ucfs=1&',
    },
    {
      name: 'Ramada Plaza Marco Polo Beach Resort',
      walkingTime: isRTL ? '45 דקות' : language === 'fr' ? '45 minutes' : '45 minutes',
      distance: '2.0 miles',
      address: '19201 Collins Ave, Sunny Isles Beach, FL 33160',
      bookingUrl: 'https://www.booking.com/hotel/us/ramada-plaze-by-wyndham-marco-polo-beach-resort.html?aid=311088&label=new-port-beachside-and-resort-7fG8lUCFEt5NnYPrJh1mFwS392981011628%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-316693377492%3Alp9011934%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbbZAlxiWh21nxNbr91JuRM&sid=38757007fb01242fb01eeb6bb0f76fe6&dest_id=20023182&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=2&hpos=2&no_rooms=1&req_adults=2&req_children=0&room1=A%2CA&sb_price_type=total&sr_order=popularity&srepoch=1749045042&srpvid=1a8161545726035c&type=total&ucfs=1&',
    },
    {
      name: 'Marenas Beach Resort',
      walkingTime: isRTL ? '40 דקות' : language === 'fr' ? '40 minutes' : '40 minutes',
      distance: '2.0 miles',
      address: '18683 Collins Ave, Sunny Isles Beach, FL 33160',
      bookingUrl: 'https://www.booking.com/hotel/us/marenas-sunny-isles-beach.html?label=le-meridien-sunny-isles-beach-h9lLgLyLEVJHN4d15T*BGgS168886059002%3Apl%3Ata%3Ap1%3Ap2%3Aac%3Aap%3Aneg%3Afi%3Atikwd-341869719981%3Alp9011934%3Ali%3Adec%3Adm%3Appccp%3DUmFuZG9tSVYkc2RlIyh9YbbZAlxiWh21nxNbr91JuRM&sid=38757007fb01242fb01eeb6bb0f76fe6&aid=311088&ucfs=1&arphpl=1&dest_id=20023182&dest_type=city&group_adults=2&req_adults=2&no_rooms=1&group_children=0&req_children=0&hpos=1&hapos=1&sr_order=popularity&srpvid=b70561abfda103b2&srepoch=1749045214&from=searchresults',
    },
  ];

  return (
    <>
      <Section
        id="accommodations"
        title={isRTL ? 'מקומות לינה בקרבת מקום' : language === 'fr' ? 'Hébergements à proximité' : 'Nearby Accommodations'}
        subtitle={isRTL 
          ? 'מלונות מומלצים במרחק הליכה מבית הכנסת'
          : language === 'fr'
          ? 'Hôtels recommandés à distance de marche de la synagogue'
          : 'Recommended hotels within walking distance of the synagogue'}
        className="bg-white relative pb-32"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hotels.map((hotel, index) => (
            <motion.div
              key={hotel.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg p-4 sm:p-6 border border-gray-100 hover:border-primary-500 transition-all duration-300"
            >
              <h3 className="text-lg sm:text-xl font-bold text-secondary-900 mb-3 line-clamp-2">
                {hotel.name}
              </h3>
              
              <div className="flex items-start space-x-2 mb-2">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0 mt-1" />
                <div className={`${isRTL ? 'mr-2' : 'ml-2'}`}>
                  <p className="text-secondary-600 text-sm line-clamp-2">{hotel.address}</p>
                  <div className="flex flex-wrap items-center mt-2 gap-3">
                    <p className="text-primary-500 font-medium text-sm whitespace-nowrap">
                      {isRTL ? `${hotel.distance} מרחק` : language === 'fr' ? `Distance: ${hotel.distance}` : `Distance: ${hotel.distance}`}
                    </p>
                    <div className="flex items-center text-secondary-600">
                      <Clock className={`w-4 h-4 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                      <span className="text-sm whitespace-nowrap">
                        {isRTL ? `${hotel.walkingTime} הליכה` : language === 'fr' ? `${hotel.walkingTime} à pied` : `${hotel.walkingTime} walk`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <a
                href={hotel.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary-500 hover:text-primary-600 font-medium mt-3 transition-colors"
              >
                {isRTL ? 'הזמן עכשיו' : language === 'fr' ? 'Réserver maintenant' : 'Book Now'}
                <ExternalLink className={`w-4 h-4 ${isRTL ? 'mr-1' : 'ml-1'}`} />
              </a>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Logo Overlay */}
      <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
        <motion.img
          src="https://i.postimg.cc/nhHpHqPn/3.png"
          alt="Shuva Israel"
          className="w-32 h-32 object-contain"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </>
  );
};

export default Accommodations;