import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from "framer-motion";

type ModernPreloaderProps = {
  onAnimationComplete?: () => void;
};

const ModernPreloader: React.FC<ModernPreloaderProps> = ({ onAnimationComplete }) => {
  const [currentPhase, setCurrentPhase] = useState('loading'); // loading, revealing, complete
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showName, setShowName] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Enhanced particle system
  interface Particle {
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    life: number;
    maxLife: number;
    hue: number;
    brightness: number;
  }
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Initialize particles
    const newParticles = Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 3 + 1,
      life: Math.random() * 100 + 50,
      maxLife: Math.random() * 100 + 50,
      hue: Math.random() * 60 + 200,
      brightness: Math.random() * 50 + 30,
    }));
    setParticles(newParticles);

    // Mouse tracking
    interface MousePosition {
      x: number;
      y: number;
    }

    interface Particle {
      id: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      life: number;
      maxLife: number;
      hue: number;
      brightness: number;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Enhanced loading simulation
    const progressInterval = setInterval(() => {
      setLoadingProgress(prev => {
        const increment = Math.random() * 4 + 1;
        const newProgress = Math.min(prev + increment, 100);
        
        if (newProgress >= 100) {
          clearInterval(progressInterval);
          
          // Trigger glitch effect
          setGlitchActive(true);
          setTimeout(() => setGlitchActive(false), 300);
          
          setTimeout(() => {
            setCurrentPhase('revealing');
            setShowName(true);
            setTimeout(() => {
              setCurrentPhase('complete');
              setTimeout(() => {
                onAnimationComplete?.();
              }, 2500);
            }, 2000);
          }, 800);
        }
        
        return newProgress;
      });
    }, 60);

    return () => {
      clearInterval(progressInterval);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [onAnimationComplete]);

  // Canvas particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationId: number | undefined;
    
    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      particles.forEach(particle => {
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Mouse interaction
        const dx = mousePosition.x - particle.x;
        const dy = mousePosition.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          particle.vx += dx * 0.0001;
          particle.vy += dy * 0.0001;
        }
        
        // Boundaries
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
        
        // Update life
        particle.life -= 0.5;
        if (particle.life <= 0) {
          particle.life = particle.maxLife;
          particle.x = Math.random() * canvas.width;
          particle.y = Math.random() * canvas.height;
        }
        
        // Draw particle
        const opacity = particle.life / particle.maxLife;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${particle.hue}, 70%, ${particle.brightness}%, ${opacity * 0.8})`;
        ctx.fill();
        
        // Add glow effect
        ctx.shadowBlur = 20;
        ctx.shadowColor = `hsl(${particle.hue}, 70%, ${particle.brightness}%)`;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [particles, mousePosition]);

  const letterVariants: Variants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: custom * 0.1,
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    })
  };

  const glitchVariants = {
    normal: { x: 0, y: 0, filter: 'none' },
    glitch: {
      x: [0, -2, 2, -1, 1, 0],
      y: [0, 1, -1, 2, -2, 0],
      filter: [
        'none',
        'hue-rotate(90deg) saturate(2)',
        'hue-rotate(180deg) saturate(1.5)',
        'hue-rotate(270deg) saturate(2)',
        'none'
      ],
      transition: {
        duration: 0.3,
        times: [0, 0.2, 0.4, 0.6, 0.8, 1]
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      {/* Canvas for particle effects */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-10"
      />

      {/* Dynamic background layers */}
      <div className="absolute inset-0">
        {/* Animated gradient meshes */}
        <motion.div
          className="absolute inset-0 opacity-60"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.4) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.4) 0%, transparent 50%)',
              'radial-gradient(circle at 40% 80%, rgba(119, 255, 198, 0.4) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.4) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Neural network lines */}
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            background: `
              linear-gradient(45deg, transparent 49%, rgba(59, 130, 246, 0.5) 50%, transparent 51%),
              linear-gradient(-45deg, transparent 49%, rgba(147, 51, 234, 0.5) 50%, transparent 51%)
            `,
            backgroundSize: '60px 60px'
          }}
          animate={{
            x: [0, 60, 0],
            y: [0, 60, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Holographic scanlines */}
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'linear-gradient(0deg, transparent 50%, rgba(0, 255, 255, 0.1) 51%, transparent 52%)',
            backgroundSize: '100% 4px'
          }}
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen p-8">
        
        {/* Loading Phase */}
        <AnimatePresence mode="wait">
          {currentPhase === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-center"
            >
              {/* Hexagonal Loader */}
              <div className="relative mb-12">
                <motion.div
                  className="w-32 h-32 mx-auto relative"
                  animate={{ rotateZ: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  {/* Outer hexagon */}
                  <div className="absolute inset-0 border-2 border-cyan-400/50 transform rotate-0"
                       style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                  </div>
                  
                  {/* Inner rotating elements */}
                  <motion.div
                    className="absolute inset-4 border-2 border-purple-400/70 transform"
                    style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                    animate={{ rotateZ: -360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Central pulsing core */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full shadow-lg shadow-cyan-400/50" />
                  </motion.div>
                </motion.div>
              </div>

              {/* Enhanced loading text */}
              <motion.div
                className="space-y-4 mb-8"
                variants={glitchVariants}
                animate={glitchActive ? 'glitch' : 'normal'}
              >
                <motion.h2
                  className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                  animate={{ 
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  style={{ backgroundSize: '200% 100%' }}
                >
                  INITIALIZING
                </motion.h2>
                
                <motion.p
                  className="text-lg text-cyan-300/80 font-mono tracking-widest"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  NEURAL NETWORK LOADING...
                </motion.p>
              </motion.div>

              {/* Advanced progress bar */}
              <div className="w-96 max-w-full relative">
                <div className="h-3 bg-gray-800/50 rounded-full overflow-hidden backdrop-blur-sm border border-cyan-400/30">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-full shadow-lg relative"
                    initial={{ width: 0 }}
                    animate={{ width: `${loadingProgress}%` }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    {/* Moving highlight */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>
                </div>
                
                {/* Progress details */}
                <div className="flex justify-between mt-2 text-sm font-mono">
                  <span className="text-cyan-300/70">{Math.round(loadingProgress)}%</span>
                  <span className="text-purple-300/70">
                    {loadingProgress < 30 ? 'Loading Assets...' :
                     loadingProgress < 60 ? 'Connecting Neural Networks...' :
                     loadingProgress < 90 ? 'Optimizing Interface...' :
                     'Finalizing Experience...'}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Name Reveal Phase */}
        <AnimatePresence>
          {showName && (
            <motion.div
              key="name"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-center relative"
            >
              {/* Holographic name container */}
              <div className="relative">
                {/* Dynamic background glow */}
                <motion.div
                  className="absolute -inset-8 bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-pink-500/30 rounded-3xl blur-3xl"
                  animate={{
                    scale: [1, 1.05, 1],
                    rotate: [0, 1, -1, 0],
                    opacity: [0.3, 0.7, 0.3],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                
                {/* First name with 3D effect */}
                <motion.div className="relative mb-4 perspective-1000">
                  <motion.h1
                    className="text-7xl md:text-9xl font-black tracking-tight"
                    style={{
                      background: 'linear-gradient(45deg, #00f5ff, #8b5cf6, #ec4899, #00f5ff)',
                      backgroundSize: '400% 400%',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))',
                    }}
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    {['J', 'O', 'H', 'N'].map((letter, i) => (
                      <motion.span
                        key={i}
                        custom={i}
                        variants={letterVariants}
                        initial="hidden"
                        animate="visible"
                        className="inline-block"
                        whileHover={{ 
                          y: -10, 
                          rotateY: 15,
                          transition: { duration: 0.3 }
                        }}
                      >
                        {letter}
                      </motion.span>
                    ))}
                  </motion.h1>
                </motion.div>
                
                {/* Last name */}
                <motion.h2
                  className="text-4xl md:text-6xl font-light text-white/90 tracking-[0.2em] mb-8"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.8 }}
                >
                  {['D', 'O', 'E'].map((letter, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={{ opacity: 0, rotateY: 90 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      transition={{ duration: 0.6, delay: 0.8 + i * 0.1 }}
                      whileHover={{ 
                        scale: 1.2, 
                        color: '#00f5ff',
                        transition: { duration: 0.2 }
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.h2>
              </div>

              {/* Animated separator */}
              <motion.div
                className="relative mx-auto mb-8"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, delay: 1.2 }}
              >
                <div className="h-px w-64 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
                <motion.div
                  className="absolute inset-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1.5 }}
                />
              </motion.div>

              {/* Enhanced tagline */}
              <motion.div
                className="space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
              >
                <p className="text-xl text-cyan-300/80 font-light tracking-wide">
                  Digital Experience Architect
                </p>
                <p className="text-sm text-purple-300/60 font-mono tracking-widest">
                  // Crafting Tomorrow's Interfaces
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Completion Phase */}
        <AnimatePresence>
          {currentPhase === 'complete' && (
            <motion.div
              key="complete"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none z-30"
            >
              {/* Expanding energy rings */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 border border-cyan-400/40 rounded-full"
                  style={{
                    width: "4px",
                    height: "4px",
                    marginLeft: "-2px",
                    marginTop: "-2px",
                  }}
                  animate={{
                    width: ["4px", "400px", "800px"],
                    height: ["4px", "400px", "800px"],
                    marginLeft: ["-2px", "-200px", "-400px"],
                    marginTop: ["-2px", "-200px", "-400px"],
                    opacity: [1, 0.5, 0],
                    borderColor: [
                      "rgba(6, 182, 212, 0.4)",
                      "rgba(168, 85, 247, 0.4)",
                      "rgba(236, 72, 153, 0.4)"
                    ]
                  }}
                  transition={{
                    duration: 2.5,
                    delay: i * 0.2,
                    ease: "easeOut",
                  }}
                />
              ))}
              
              {/* Final flash */}
              {/* <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-pink-400/20"
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{ duration: 1, delay: 1.5 }}
              /> */}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ModernPreloader;