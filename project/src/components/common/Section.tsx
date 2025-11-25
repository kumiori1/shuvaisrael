import React from 'react';
import Container from './Container';
import { useLanguage } from '../../context/LanguageContext';
import { motion } from 'framer-motion';

interface SectionProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  fullWidth?: boolean;
}

const Section: React.FC<SectionProps> = ({
  title,
  subtitle,
  children,
  className = '',
  id,
  fullWidth = false,
}) => {
  const { isRTL } = useLanguage();
  
  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      }
    }
  };

  const Content = () => (
    <>
      {(title || subtitle) && (
        <div className="mb-10 text-center">
          {title && (
            <motion.h2 
              className="section-title inline-block text-3xl md:text-4xl font-serif font-bold mb-3 text-secondary-900 after:right-0 after:mx-auto" 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {title}
            </motion.h2>
          )}
          {subtitle && (
            <motion.p 
              className="text-lg text-secondary-600 mt-2 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      )}
      {children}
    </>
  );

  return (
    <motion.section 
      id={id}
      className={`py-16 md:py-24 ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={sectionVariants}
    >
      {fullWidth ? (
        <Content />
      ) : (
        <Container>
          <Content />
        </Container>
      )}
    </motion.section>
  );
};

export default Section;