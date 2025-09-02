import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled, { keyframes } from 'styled-components';

const rotateOne = keyframes`
  0% { transform: rotateX(35deg) rotateY(-45deg) rotateZ(0deg); }
  100% { transform: rotateX(35deg) rotateY(-45deg) rotateZ(360deg); }
`;

const rotateTwo = keyframes`
  0% { transform: rotateX(50deg) rotateY(10deg) rotateZ(0deg); }
  100% { transform: rotateX(50deg) rotateY(10deg) rotateZ(360deg); }
`;

const rotateThree = keyframes`
  0% { transform: rotateX(35deg) rotateY(55deg) rotateZ(0deg); }
  100% { transform: rotateX(35deg) rotateY(55deg) rotateZ(360deg); }
`;

const LoaderContainer = styled.div`
  position: relative;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  perspective: 800px;
`;

const InnerRing = styled.div`
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  
  &.one {
    left: 0%;
    top: 0%;
    animation: ${rotateOne} 1s linear infinite;
    border-bottom: 3px solid #48F4FF;
  }
  
  &.two {
    right: 0%;
    top: 0%;
    animation: ${rotateTwo} 1s linear infinite;
    border-right: 3px solid #13B2D1;
  }
  
  &.three {
    right: 0%;
    bottom: 0%;
    animation: ${rotateThree} 1s linear infinite;
    border-top: 3px solid #8E1EFF;
  }
`;

const BackgroundContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #0A1530 0%, #303A53 50%, #0A1530 100%);
`;

interface LoadingScreenProps {
  isVisible: boolean;
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ isVisible, onComplete }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onComplete();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isVisible, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Custom gradient background */}
          <BackgroundContainer />
          
          {/* Subtle overlay pattern */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `
                linear-gradient(rgba(72, 244, 255, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(72, 244, 255, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }}
          />
          
          {/* Main content */}
          <div className="relative z-10 flex flex-col items-center space-y-12">
            {/* 3D Rotating Rings Loader */}
            <motion.div
              initial={{ scale: 0, rotateY: -180 }}
              animate={{ scale: 1, rotateY: 0 }}
              transition={{ 
                duration: 1,
                ease: "easeOut",
                type: "spring",
                stiffness: 80
              }}
            >
              <LoaderContainer>
                <InnerRing className="one" />
                <InnerRing className="two" />
                <InnerRing className="three" />
              </LoaderContainer>
            </motion.div>
            
            {/* Loading Text */}
            <motion.div
              className="text-center space-y-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <h2 className="text-2xl font-light text-white tracking-wide">
                Loading
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  …
                </motion.span>
              </h2>
              
              {/* Progress Bar */}
              <motion.div
                className="w-40 h-0.5 bg-[#303A53]/50 rounded-full mx-auto overflow-hidden"
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-[#8E1EFF] to-[#48F4FF] rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ 
                    duration: 2.8,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            </motion.div>
            
            {/* Subtitle */}
            <motion.p
              className="text-white/60 text-sm font-light tracking-wider"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              Initializing experience
            </motion.p>
          </div>
          
          {/* Ambient floating particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-[#48F4FF]/30 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  x: [0, Math.random() * 20 - 10, 0],
                  opacity: [0.2, 0.6, 0.2],
                  scale: [1, 1.5, 1]
                }}
                transition={{
                  duration: 4 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
          
          {/* Subtle glow effect around loader */}
          <motion.div
            className="absolute"
            style={{
              width: '120px',
              height: '120px',
              background: 'radial-gradient(circle, rgba(142, 30, 255, 0.2) 0%, transparent 70%)',
              borderRadius: '50%',
              filter: 'blur(20px)',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -60px)'
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;