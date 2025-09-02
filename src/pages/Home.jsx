import React from 'react';
import { Brain, Upload, Shield, Zap, Users, Award, Activity, Cpu, Database, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = ({ onNavigate }) => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced deep learning models trained on thousands of MRI scans'
    },
    {
      icon: Zap,
      title: 'Fast Results',
      description: 'Get analysis results in seconds, not hours'
    },
    {
      icon: Shield,
      title: 'Medical Grade Security',
      description: 'HIPAA compliant with enterprise-level data protection'
    },
    {
      icon: Award,
      title: '96.8% Accuracy',
      description: 'Clinically validated with leading medical institutions'
    }
  ];

  const stats = [
    { label: 'Scans Analyzed', value: '50,000+', icon: Activity, color: 'text-blue-500' },
    { label: 'Medical Centers', value: '150+', icon: Globe, color: 'text-green-500' },
    { label: 'Countries', value: '25', icon: Users, color: 'text-purple-500' },
    { label: 'Accuracy Rate', value: '96.8%', icon: Cpu, color: 'text-orange-500' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-500 text-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/10 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, -100],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>
        
        <div className="max-w-7xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center relative z-10"
          >
            <div className="mb-6">
              <motion.div 
                className="inline-flex p-4 bg-white/10 rounded-full mb-4"
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Brain className="h-12 w-12" />
              </motion.div>
              <h1 className="text-5xl font-bold mb-4">
                AI Brain Tumor Detection
              </h1>
              <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
                Advanced artificial intelligence for rapid, accurate brain tumor detection 
                from MRI scans. Trusted by medical professionals worldwide.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => onNavigate('upload')}
                className="px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold shadow-lg relative overflow-hidden group"
                whileHover={{ 
                  scale: 1.05,
                  y: -2,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">Upload MRI Scan</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-accent-100 to-primary-100"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
              <motion.button
                onClick={() => onNavigate('dashboard')}
                className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold relative overflow-hidden group"
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(255, 255, 255, 0.1)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">View Dashboard</span>
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="absolute inset-0 flex items-center justify-center text-primary-600 font-semibold"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  View Dashboard
                </motion.span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="text-center group cursor-pointer"
                whileHover={{ 
                  scale: 1.05,
                  y: -5
                }}
              >
                <div className="flex items-center justify-center mb-3">
                  <motion.div
                    className={`p-3 rounded-full bg-gray-100 ${stat.color} group-hover:scale-110 transition-transform`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <stat.icon className="h-6 w-6" />
                  </motion.div>
                </div>
                <motion.p 
                  className="text-3xl font-bold text-primary-500 mb-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, type: "spring" }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-neutral-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-background py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-secondary-500 mb-4">
              Why Choose Our AI Analysis?
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Our advanced AI system provides fast, accurate, and reliable brain tumor detection 
              to support medical professionals in diagnosis and treatment planning.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all group cursor-pointer"
                whileHover={{ 
                  y: -8,
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                }}
              >
                <motion.div 
                  className="p-3 bg-primary-100 rounded-full w-fit mb-4 group-hover:bg-primary-200 transition-colors"
                  whileHover={{ 
                    scale: 1.1,
                    rotate: [0, -10, 10, 0]
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <feature.icon className="h-6 w-6 text-primary-500 group-hover:text-primary-600" />
                </motion.div>
                <h3 className="text-lg font-semibold text-secondary-500 mb-2">
                  {feature.title}
                </h3>
                <p className="text-neutral-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-accent-100 to-primary-50 py-16 relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-32 h-32 border border-primary-300 rounded-full"
              style={{
                left: `${20 + i * 15}%`,
                top: `${10 + (i % 2) * 60}%`,
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10"
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Upload className="h-16 w-16 text-primary-500 mx-auto mb-6" />
            </motion.div>
            <h2 className="text-3xl font-bold text-secondary-500 mb-4">
              Ready to Analyze Your MRI?
            </h2>
            <p className="text-xl text-neutral-600 mb-8">
              Upload your brain MRI scan and get AI-powered analysis results in seconds.
            </p>
            <motion.button
              onClick={() => onNavigate('upload')}
              className="px-8 py-3 bg-primary-500 text-white rounded-lg font-semibold shadow-lg relative overflow-hidden group"
              whileHover={{ 
                scale: 1.05,
                y: -3,
                boxShadow: "0 20px 25px -5px rgba(0, 119, 182, 0.3)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Start Analysis Now</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700"
                initial={{ x: "-100%" }}
                whileHover={{ x: "0%" }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;