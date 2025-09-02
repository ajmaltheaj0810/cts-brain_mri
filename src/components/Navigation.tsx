import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, Briefcase, Mail, Home, ChevronDown, Trophy, GraduationCap, Code, Award } from 'lucide-react';

interface NavigationProps {
  scrollY: number;
}

const Navigation: React.FC<NavigationProps> = ({ scrollY }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { name: 'Home', href: '#home', icon: Home },
    { name: 'Experience', href: '#about', icon: Briefcase },
    { name: 'Education', href: '#education', icon: GraduationCap },
    { name: 'Projects', href: '#projects', icon: Code },
    { name: 'Achievements', href: '#achievements', icon: Trophy },
    { name: 'Certifications', href: '#certifications', icon: Award },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  useEffect(() => {
    setIsScrolled(scrollY > 50);
  }, [scrollY]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'education', 'projects', 'achievements', 'certifications', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      setActiveSection(currentSection || 'home');
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const sectionId = href.substring(1);
      // Handle special case for education section
      const targetId = sectionId === 'education' ? 'education' : sectionId;
      const element = document.getElementById(targetId);
      if (element) {
        const headerOffset = 80; // Account for fixed header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const getActiveSection = (href: string) => {
    const sectionId = href.substring(1);
    if (sectionId === 'about') return activeSection === 'about';
    if (sectionId === 'education') return activeSection === 'education';
    if (sectionId === 'projects') return activeSection === 'projects';
    if (sectionId === 'achievements') return activeSection === 'achievements';
    if (sectionId === 'certifications') return activeSection === 'certifications';
    if (sectionId === 'contact') return activeSection === 'contact';
    if (sectionId === 'home') return activeSection === 'home';
    return false;
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-black/90 backdrop-blur-md border-b border-gray-800/30' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
            {/* Logo - Responsive sizing */}
            <motion.div
              className="flex items-center gap-2 sm:gap-3 cursor-pointer"
              onClick={() => scrollToSection('#home')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Purple hexagon logo */}
              <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center transform rotate-12">
                <div className="w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6 bg-white/20 rounded-sm transform -rotate-12" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg md:text-xl font-bold text-white">John</h1>
                <p className="text-xs sm:text-sm text-gray-400 -mt-1 hidden sm:block">Code Meets Creativity.</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2 xl:space-x-4">
              {navItems.map((item, index) => {
                const IconComponent = item.icon;
                const isActive = getActiveSection(item.href);
                
                return (
                  <motion.div
                    key={item.name}
                    className="relative"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                  >
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className={`relative px-2 xl:px-3 py-2 text-xs xl:text-sm font-medium transition-all duration-300 flex items-center gap-1 xl:gap-2 rounded-lg hover:bg-white/5 ${
                        isActive
                          ? 'text-white bg-white/10' 
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <IconComponent className="w-3 h-3 xl:w-4 xl:h-4" />
                      <span>{item.name}</span>
                      
                      {/* Active indicator */}
                      {isActive && (
                        <motion.div
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"
                          layoutId="activeTab"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden p-2 rounded-lg bg-gray-800/50 border border-gray-700/50 hover:border-purple-400/50 hover:bg-purple-400/10 transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-gray-300" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-md lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col items-center justify-center min-h-screen px-6">
              {/* Mobile Navigation Links */}
              <div className="space-y-4 sm:space-y-6 md:space-y-8 text-center">
                {navItems.map((item, index) => {
                  const IconComponent = item.icon;
                  const isActive = getActiveSection(item.href);
                  
                  return (
                    <motion.button
                      key={item.name}
                      onClick={() => scrollToSection(item.href)}
                      className={`flex items-center gap-3 sm:gap-4 text-lg sm:text-xl md:text-2xl font-medium transition-colors duration-300 ${
                        isActive ? 'text-purple-400' : 'text-gray-300 hover:text-white'
                      }`}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      whileHover={{ scale: 1.05, x: 10 }}
                    >
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
                      <span>{item.name}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;