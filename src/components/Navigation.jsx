import React from 'react';
import { Brain, Upload, History, BarChart3, Home, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const Navigation = ({ currentPage, onNavigate }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'upload', label: 'Upload MRI', icon: Upload },
    { id: 'history', label: 'History', icon: History },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  ];

  return (
    <motion.nav 
      className="bg-white shadow-lg border-b border-neutral-100 relative"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      {/* Animated top border */}
      <motion.div
        className="absolute top-0 left-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500"
        initial={{ width: 0 }}
        animate={{ width: "100%" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div 
              className="p-2 bg-primary-500 rounded-lg"
              animate={{ 
                boxShadow: [
                  "0 0 0 0 rgba(0, 119, 182, 0.4)",
                  "0 0 0 10px rgba(0, 119, 182, 0)",
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Brain className="h-6 w-6 text-white" />
              </motion.div>
            </motion.div>
            <div>
              <h1 className="text-xl font-bold text-secondary-500">MRI Analyzer</h1>
              <motion.p 
                className="text-xs text-neutral-500"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Brain Tumor Detection
              </motion.p>
            </div>
          </motion.div>

          {/* Navigation Items */}
          <div className="flex space-x-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <motion.button
                key={id}
                onClick={() => onNavigate(id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                  currentPage === id
                    ? 'bg-primary-500 text-white shadow-md relative'
                    : 'text-secondary-500 hover:bg-accent-100 hover:text-primary-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {currentPage === id && (
                  <motion.div
                    className="absolute inset-0 bg-primary-600 rounded-lg"
                    layoutId="activeTab"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <motion.div
                  className="relative z-10 flex items-center space-x-2"
                  whileHover={{ x: 2 }}
                >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{label}</span>
                </motion.div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;