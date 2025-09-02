// import React, { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';

// interface MovingParticlesProps {
//   className?: string;
//   density?: 'low' | 'medium' | 'high';
//   colors?: string[];
//   speed?: 'slow' | 'medium' | 'fast';
// }

// const MovingParticles: React.FC<MovingParticlesProps> = ({ 
//   className = '',
//   density = 'medium',
//   colors = ['#FFF', '#9F7AEA', '#48F4FF', '#13B2D1'],
//   speed = 'medium'
// }) => {
//   const [particles, setParticles] = useState<Array<{
//     id: number;
//     x: number;
//     y: number;
//     size: number;
//     color: string;
//     speed: number;
//     opacity: number;
//   }>>([]);

//   // Generate particles based on density
//   const getParticleCount = () => {
//     switch (density) {
//       case 'low': return { small: 20, medium: 10, large: 5 };
//       case 'medium': return { small: 30, medium: 15, large: 8 };
//       case 'high': return { small: 50, medium: 25, large: 12 };
//       default: return { small: 30, medium: 15, large: 8 };
//     }
//   };

//   // Get animation duration based on speed
//   const getAnimationDuration = (particleSize: number) => {
//     const baseSpeed = speed === 'slow' ? 100 : speed === 'fast' ? 40 : 70;
//     return baseSpeed + (particleSize * 15); // Larger particles move slower
//   };

//   useEffect(() => {
//     const counts = getParticleCount();
//     const newParticles: typeof particles = [];
//     let id = 0;

//     // Generate small particles (1px)
//     for (let i = 0; i < counts.small; i++) {
//       newParticles.push({
//         id: id++,
//         x: Math.random() * 100,
//         y: Math.random() * 100,
//         size: 1,
//         color: colors[Math.floor(Math.random() * colors.length)],
//         speed: getAnimationDuration(1),
//         opacity: 0.2 + Math.random() * 0.3
//       });
//     }

//     // Generate medium particles (2px)
//     for (let i = 0; i < counts.medium; i++) {
//       newParticles.push({
//         id: id++,
//         x: Math.random() * 100,
//         y: Math.random() * 100,
//         size: 2,
//         color: colors[Math.floor(Math.random() * colors.length)],
//         speed: getAnimationDuration(2),
//         opacity: 0.3 + Math.random() * 0.2
//       });
//     }

//     // Generate large particles (3px)
//     for (let i = 0; i < counts.large; i++) {
//       newParticles.push({
//         id: id++,
//         x: Math.random() * 100,
//         y: Math.random() * 100,
//         size: 3,
//         color: colors[Math.floor(Math.random() * colors.length)],
//         speed: getAnimationDuration(3),
//         opacity: 0.4 + Math.random() * 0.2
//       });
//     }

//     setParticles(newParticles);
//   }, [density, speed, colors]);

//   return (
//     <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
//       {/* Main moving particles - simple vertical movement */}
//       {particles.map((particle) => (
//         <motion.div
//           key={particle.id}
//           className="absolute rounded-full"
//           style={{
//             left: `${particle.x}%`,
//             top: `${particle.y}%`,
//             width: `${particle.size}px`,
//             height: `${particle.size}px`,
//             backgroundColor: particle.color,
//             opacity: particle.opacity,
//           }}
//           animate={{
//             y: [0, -window.innerHeight - 100],
//             opacity: [particle.opacity, particle.opacity * 0.3, particle.opacity]
//           }}
//           transition={{
//             duration: particle.speed,
//             repeat: Infinity,
//             ease: "linear",
//             delay: Math.random() * particle.speed
//           }}
//         />
//       ))}
      
//       {/* Additional gentle floating particles */}
//       {Array.from({ length: 8 }).map((_, i) => (
//         <motion.div
//           key={`float-${i}`}
//           className="absolute w-1 h-1 rounded-full"
//           style={{
//             left: `${Math.random() * 100}%`,
//             top: `${Math.random() * 100}%`,
//             backgroundColor: colors[Math.floor(Math.random() * colors.length)],
//             opacity: 0.15 + Math.random() * 0.2,
//           }}
//           animate={{
//             y: [0, -20, 0],
//             opacity: [0.15, 0.4, 0.15],
//             scale: [1, 1.1, 1]
//           }}
//           transition={{
//             duration: 10 + Math.random() * 5,
//             repeat: Infinity,
//             delay: Math.random() * 8,
//             ease: "easeInOut"
//           }}
//         />
//       ))}
//     </div>
//   );
// };

// export default MovingParticles;