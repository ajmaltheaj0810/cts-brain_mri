import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, User } from 'lucide-react';
// import MovingParticles from './MovingParticles';

interface HeroSectionProps {
  scrollY: number;
}

const HeroSection: React.FC<HeroSectionProps> = ({ scrollY }) => {
  const { scrollYProgress } = useScroll();
  
  // Enhanced parallax zoom effects - more dramatic zoom on scroll
  const imageScale = useTransform(scrollYProgress, [0, 0.4, 0.8], [1, 1.4, 1.8]);
  const imageY = useTransform(scrollYProgress, [0, 0.5], [0, -150]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7], [1, 0.8, 0.3]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.2]);

  // Background parallax effects
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <section className="relative overflow-hidden bg-black" style={{ minHeight: '100vh' }}>
      {/* Enhanced Background with Parallax */}
      <motion.div 
        className="absolute inset-0 overflow-hidden"
        style={{ 
          y: bgY,
          scale: bgScale
        }}
      >
        {/* Moving Particles Background */}
        {/* <MovingParticles 
          density="medium"
          speed="medium"
          colors={['#FFF', '#9F7AEA', '#48F4FF', '#13B2D1', '#8E1EFF']}
          className="z-0"
        /> */}
      </motion.div>

      {/* Parallax gradient overlays */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-purple-900/8 via-transparent to-purple-800/8"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
      />
      <motion.div 
        className="absolute inset-0 bg-gradient-to-tr from-transparent via-purple-500/5 to-transparent"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -50]) }}
      />

      {/* Main Content Container with proper spacing */}
      <div className="relative z-10 w-full h-full flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-20 items-center min-h-[calc(100vh-8rem)] sm:min-h-[calc(100vh-10rem)] lg:min-h-[calc(100vh-12rem)]">
            {/* Left Content with Parallax - Mobile First */}
            <motion.div
              className="space-y-4 sm:space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-1 flex flex-col justify-center"
              style={{ 
                y: contentY,
                opacity: contentOpacity
              }}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Tagline Badge - Improved spacing */}
              <motion.div
                className="flex justify-center lg:justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <motion.div
                  className="inline-flex items-center px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-gradient-to-r from-purple-500/10 to-purple-400/10 border border-purple-400/20 rounded-full text-xs sm:text-sm text-purple-300 backdrop-blur-sm"
                  whileHover={{ 
                    scale: 1.05,
                    borderColor: "rgba(154, 95, 255, 0.4)",
                    backgroundColor: "rgba(154, 95, 255, 0.15)"
                  }}
                >
                  <motion.div
                    className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-400 rounded-full mr-2 sm:mr-3"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  Built with Passion & Innovation
                </motion.div>
              </motion.div>

              {/* Main Heading - Responsive Typography with proper spacing */}
              <div className="space-y-3 sm:space-y-4 md:space-y-6">
                <motion.h1 
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold text-white leading-tight"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  Meet{' '}
                  <motion.span 
                    className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-500 to-purple-300 relative block sm:inline"
                    style={{
                      backgroundImage: "linear-gradient(90deg, #9A5FFF, #D9BFFF)"
                    }}
                    whileHover={{
                      backgroundImage: "linear-gradient(90deg, #D9BFFF, #9A5FFF)",
                      transition: { duration: 0.3 }
                    }}
                  >
                    John
                    {/* Subtle glow effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-purple-300/20 blur-xl -z-10"
                      animate={{
                        opacity: [0.1, 0.2, 0.1],
                        scale: [0.9, 1.1, 0.9]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </motion.span>
                </motion.h1>
                
                {/* Animated Shimmer Text */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="relative"
                >
                  <p className="shimmer-text text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-light leading-relaxed">
                    A Passionate Front-end Developer
                  </p>
                </motion.div>
              </div>

              {/* Description - Responsive Text with proper spacing */}
              <motion.p 
                className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0 px-2 sm:px-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                I build{' '}
                <span className="text-purple-300 font-medium">responsive</span>,{' '}
                <span className="text-purple-200 font-medium">performance-driven</span> websites 
                and enjoy turning creative ideas into elegant, functional code that makes a difference.
              </motion.p>

              {/* CTA Buttons - Mobile Responsive with proper spacing */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6 justify-center lg:justify-start px-2 sm:px-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                <motion.button
                  className="flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-6 md:px-8 py-3 sm:py-3.5 md:py-4 bg-gradient-to-r from-purple-500 to-purple-400 text-white rounded-full font-medium transition-all duration-300 group border border-purple-400/30 shadow-lg shadow-purple-500/25 w-full sm:w-auto text-sm sm:text-base"
                  style={{
                    background: "linear-gradient(135deg, #9A5FFF, #D9BFFF)"
                  }}
                  whileHover={{ 
                    scale: 1.02, 
                    y: -2,
                    boxShadow: "0 20px 40px -10px rgba(154, 95, 255, 0.4)"
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <a href="#projects">View Projects</a>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
                
                <motion.button
                  className="flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-6 md:px-8 py-3 sm:py-3.5 md:py-4 bg-gray-900/50 text-white rounded-full font-medium border border-gray-700/50 hover:border-purple-400/50 hover:bg-purple-400/10 transition-all duration-300 group backdrop-blur-sm w-full sm:w-auto text-sm sm:text-base"
                  whileHover={{ 
                    scale: 1.02, 
                    y: -2,
                    backgroundColor: "rgba(154, 95, 255, 0.1)"
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <User className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform duration-300" />
                  <a href="#contact">View social</a>
                </motion.button>
              </motion.div>

              {/* Social Proof Indicators - Mobile Responsive with proper spacing */}
              <motion.div
                className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 md:gap-8 pt-4 sm:pt-6 md:pt-8 text-xs sm:text-sm text-gray-500 justify-center lg:justify-start px-2 sm:px-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.4 }}
              >
                <div className="flex items-center gap-2">
                  <motion.div
                    className="w-2 h-2 bg-green-400 rounded-full"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <span>Available for work</span>
                </div>
                
              </motion.div>
            </motion.div>

            {/* Right Content - Profile Image with Enhanced Parallax Zoom - Mobile Responsive */}
            <motion.div 
              className="flex justify-center lg:justify-end relative order-1 lg:order-2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="relative">
                {/* Main Profile Image Container with Dramatic Parallax Zoom - Responsive Sizing */}
                <motion.div
                  className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] overflow-hidden rounded-2xl sm:rounded-3xl"
                  style={{ 
                    scale: imageScale,
                    y: imageY,
                    opacity: imageOpacity,
                    transformOrigin: "center center"
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.3 }
                  }}
                >
                  {/* Enhanced spotlight effect with parallax */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-purple-500/15 via-purple-400/8 to-transparent rounded-2xl sm:rounded-3xl blur-2xl sm:blur-3xl -z-10"
                    style={{
                      scale: useTransform(scrollYProgress, [0, 0.5], [1.1, 1.3]),
                      opacity: useTransform(scrollYProgress, [0, 0.3], [0.3, 0.6])
                    }}
                    animate={{
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />

                  {/* Secondary glow layer */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-tl from-purple-300/10 via-transparent to-purple-500/10 rounded-2xl sm:rounded-3xl blur-xl sm:blur-2xl -z-10"
                    style={{
                      scale: useTransform(scrollYProgress, [0, 0.5], [1.05, 1.2]),
                      rotate: useTransform(scrollYProgress, [0, 1], [0, -180])
                    }}
                  />

                  {/* Profile Image with enhanced parallax */}
                  <motion.img
                    src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="john - Front-end Developer"
                    className="w-full h-full object-cover object-center rounded-2xl sm:rounded-3xl"
                    style={{
                      filter: "contrast(1.08) brightness(1.05) saturate(1.1)"
                    }}
                    loading="eager"
                  />
                  
                  {/* Dynamic overlay that changes with scroll */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent rounded-2xl sm:rounded-3xl"
                    style={{
                      opacity: useTransform(scrollYProgress, [0, 0.5], [0.1, 0.3])
                    }}
                  />

                  {/* Animated border that pulses with scroll */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl sm:rounded-3xl border-2"
                    style={{
                      borderColor: useTransform(
                        scrollYProgress, 
                        [0, 0.3, 0.6], 
                        ["rgba(154, 95, 255, 0.2)", "rgba(217, 191, 255, 0.4)", "rgba(154, 95, 255, 0.6)"]
                      ),
                      boxShadow: useTransform(
                        scrollYProgress,
                        [0, 0.5],
                        [
                          "0 0 20px rgba(154, 95, 255, 0.2)",
                          "0 0 40px rgba(154, 95, 255, 0.5), 0 0 80px rgba(217, 191, 255, 0.3)"
                        ]
                      )
                    }}
                  />
                </motion.div>

                {/* Floating elements that move with parallax - Responsive positioning */}
                <div className="absolute inset-0 pointer-events-none">
                  {[
                    { x: -15, y: -25, delay: 0 },
                    { x: 25, y: -15, delay: 1 },
                    { x: -25, y: 15, delay: 2 },
                    { x: 20, y: 25, delay: 3 }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="absolute w-1 h-1 sm:w-1.5 sm:h-1.5 md:w-2 md:h-2 bg-purple-400/30 rounded-full"
                      style={{
                        left: `${50 + item.x}%`,
                        top: `${50 + item.y}%`,
                        transform: "translate(-50%, -50%)",
                        y: useTransform(scrollYProgress, [0, 1], [0, -100 - index * 20])
                      }}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0.7, 0.3]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: item.delay,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Enhanced Bottom Gradient with Parallax */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 md:h-32 bg-gradient-to-t from-black via-black/50 to-transparent"
        style={{
          y: useTransform(scrollYProgress, [0, 1], [0, -50])
        }}
      />

      {/* Custom CSS for shimmer animation */}
      <style>{`
        .shimmer-text {
          position: relative;
          font-family: sans-serif;
          text-transform: uppercase;
          letter-spacing: 4px;
          overflow: hidden;
          background: linear-gradient(90deg, #000, #fff, #000);
          background-repeat: no-repeat;
          background-size: 80%;
          animation: shimmer 3s linear infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: rgba(255, 255, 255, 0);
          background-clip: text;
          color: rgba(255, 255, 255, 0);
        }

        @keyframes shimmer {
          0% {
            background-position: -500%;
          }
          100% {
            background-position: 500%;
          }
        }

        /* Fallback for browsers that don't support background-clip: text */
        @supports not (-webkit-background-clip: text) {
          .shimmer-text {
            color: #ffffff;
            background: none;
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;