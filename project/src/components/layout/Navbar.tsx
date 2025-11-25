import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Menu, X, ChevronDown } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import { motion, AnimatePresence } from 'framer-motion';
import type { Language } from '../../types';

const Navbar: React.FC = () => {
  const { t } = useTranslation();
  const { language, changeLanguage, isRTL } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLanguageDropdownOpen(false);
      }
    };

    if (isLanguageDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isLanguageDropdownOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLanguageButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLanguageDropdownOpen(prev => !prev);
  };

  const navLinks = [
    { to: '/', label: t('navigation.home') },
    { to: '/about', label: t('navigation.about') },
    { to: '/schedule', label: t('navigation.schedule') },
    { to: '/events', label: t('navigation.events') },
    { to: '/#accommodations', label: isRTL ? 'מקומות לינה' : language === 'fr' ? 'Hébergements' : 'Accommodations' },
    { to: '/contact', label: t('navigation.contact') },
  ];

  const languages = [
    { code: 'en' as Language, name: 'English', flag: 'https://flagcdn.com/w40/us.png' },
    { code: 'he' as Language, name: 'עברית', flag: 'https://flagcdn.com/w40/il.png' },
    { code: 'fr' as Language, name: 'Français', flag: 'https://flagcdn.com/w40/fr.png' },
  ];

  const currentLanguage = languages.find(lang => lang.code === language);

  const handleLanguageChange = (langCode: Language) => {
    changeLanguage(langCode);
    setIsLanguageDropdownOpen(false);
  };

  const LanguageDropdown = () => (
    <div className="relative z-50" ref={dropdownRef}>
      <button
        onClick={handleLanguageButtonClick}
        className={`flex items-center gap-2 p-2 rounded-lg transition-all duration-200 ${
          isScrolled 
            ? 'hover:bg-gray-100 text-secondary-900' 
            : 'hover:bg-white hover:bg-opacity-20 text-white'
        }`}
        type="button"
        aria-expanded={isLanguageDropdownOpen}
        aria-haspopup="true"
      >
        <div className="w-6 h-6 rounded-full overflow-hidden border border-gray-200 flex-shrink-0">
          <img
            src={currentLanguage?.flag}
            alt={currentLanguage?.name}
            className="w-full h-full object-cover"
          />
        </div>
        <span className="text-sm font-medium hidden sm:block">
          {currentLanguage?.name}
        </span>
        <ChevronDown 
          className={`w-4 h-4 transition-transform duration-200 ${
            isLanguageDropdownOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>
      
      <AnimatePresence>
        {isLanguageDropdownOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 min-w-[160px] z-[60]"
            style={{ zIndex: 60 }}
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors ${
                  language === lang.code ? 'bg-primary-50 text-primary-600' : 'text-secondary-700'
                }`}
                type="button"
              >
                <div className="w-5 h-5 rounded-full overflow-hidden border border-gray-200 flex-shrink-0">
                  <img
                    src={lang.flag}
                    alt={lang.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm font-medium">{lang.name}</span>
                {language === lang.code && (
                  <div className="w-2 h-2 bg-primary-500 rounded-full ml-auto"></div>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <Container className="flex items-center justify-between">
        <Link to="/" className="flex items-center z-10">
          <img 
            src="https://i.postimg.cc/nhHpHqPn/3.png" 
            alt="Shuva Israel" 
            className="h-12 md:h-16"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <ul className={`flex ${isRTL ? 'space-x-reverse space-x-6' : 'space-x-6'}`}>
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`font-medium transition-colors whitespace-nowrap ${
                    isScrolled ? 'text-secondary-800 hover:text-primary-500' : 'text-white hover:text-primary-400'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center space-x-4">
            <LanguageDropdown />
            
            <a 
              href="https://www.paypal.com/ncp/payment/TE45M9VL6WJ3W" 
              target="_blank" 
              rel="noopener noreferrer"
              className="whitespace-nowrap"
            >
              <Button variant="primary" size="sm">
                {t('navigation.donate')}
              </Button>
            </a>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <LanguageDropdown />
          
          <button
            onClick={toggleMenu}
            className={`p-2 transition-colors ${isScrolled ? 'text-secondary-900' : 'text-white'}`}
            aria-label="Toggle menu"
            type="button"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white shadow-md overflow-hidden z-30"
          >
            <Container className="py-4">
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="block text-secondary-800 hover:text-primary-500 font-medium transition-colors py-3 px-4 rounded-lg hover:bg-secondary-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href="https://www.paypal.com/ncp/payment/TE45M9VL6WJ3W"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Button variant="primary" className="w-full">
                      {t('navigation.donate')}
                    </Button>
                  </a>
                </li>
              </ul>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;