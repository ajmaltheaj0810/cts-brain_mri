import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { ExternalLink, Github, Code, Smartphone, Brain, Cloud } from 'lucide-react';

// Memoized project data to prevent recreation on every render
const PROJECTS = [
  {
    id: 1,
    title: 'AI Analytics Dashboard',
    description: 'A comprehensive analytics platform using machine learning to provide real-time insights and predictive analytics for business intelligence.',
    icon: Brain,
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React', 'Python', 'TensorFlow', 'PostgreSQL', 'D3.js'],
    githubUrl: '#',
    liveUrl: '#',
    category: 'AI/ML',
    gradient: 'linear-gradient(135deg, #8E1EFF 0%, #13B2D1 100%)',
    bgColor: 'rgba(142, 30, 255, 0.15)',
    borderColor: 'rgba(142, 30, 255, 0.4)',
    shadowColor: 'rgba(142, 30, 255, 0.3)',
    year: '2024'
  },
  {
    id: 2,
    title: 'Cloud Infrastructure Manager',
    description: 'Scalable cloud management system with automated deployment pipelines, monitoring, and cost optimization for enterprise applications.',
    icon: Cloud,
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Prometheus'],
    githubUrl: '#',
    liveUrl: '#',
    category: 'DevOps',
    gradient: 'linear-gradient(135deg, #1195AF 0%, #48F4FF 100%)',
    bgColor: 'rgba(17, 149, 175, 0.15)',
    borderColor: 'rgba(17, 149, 175, 0.4)',
    shadowColor: 'rgba(17, 149, 175, 0.3)',
    year: '2024'
  },
  {
    id: 3,
    title: 'Mobile E-Commerce App',
    description: 'Full-stack mobile application with real-time inventory management, secure payments, and personalized shopping experience.',
    icon: Smartphone,
    image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Stripe', 'Redis'],
    githubUrl: '#',
    liveUrl: '#',
    category: 'Mobile',
    gradient: 'linear-gradient(135deg, #6D1BC1 0%, #8125DE 100%)',
    bgColor: 'rgba(109, 27, 193, 0.15)',
    borderColor: 'rgba(109, 27, 193, 0.4)',
    shadowColor: 'rgba(109, 27, 193, 0.3)',
    year: '2023'
  }
];

// Optimized smoothstep function
interface Smoothstep {
  (progress: number): number;
}

const smoothstep: Smoothstep = (progress) => progress * progress * (3 - 2 * progress);

// Memoized project card component
interface Project {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  category: string;
  gradient: string;
  bgColor: string;
  borderColor: string;
  shadowColor: string;
  year: string;
}

interface ProjectCardProps {
  project: Project;
  style?: React.CSSProperties;
  className?: string;
  zIndex?: number;
  isMobile: boolean;
  isTablet: boolean;
}

const ProjectCard = React.memo(({ project, style, className = "", zIndex = 1, isMobile, isTablet }: ProjectCardProps) => {
  const IconComponent = project.icon;
  const [isHovered, setIsHovered] = useState(false);
  
  // Memoized handlers to prevent recreation
  const handleMouseEnter = useCallback(() => {
    if (!isMobile) setIsHovered(true);
  }, [isMobile]);
  
  const handleMouseLeave = useCallback(() => {
    if (!isMobile) setIsHovered(false);
  }, [isMobile]);
  
  // Memoized card size class
  const cardSizeClass = useMemo(() => {
    if (isMobile) return 'w-72 h-[480px]';
    if (isTablet) return 'w-80 h-[520px]';
    return 'w-80 h-[560px]';
  }, [isMobile, isTablet]);
  
  // Memoized responsive classes
  const responsiveClasses = useMemo(() => ({
    imageHeight: isMobile ? 'h-40' : isTablet ? 'h-44' : 'h-48',
    iconSize: isMobile ? 'w-10 h-10' : isTablet ? 'w-12 h-12' : 'w-14 h-14',
    iconInnerSize: isMobile ? 'w-5 h-5' : isTablet ? 'w-6 h-6' : 'w-7 h-7',
    titleSize: isMobile ? 'text-lg' : isTablet ? 'text-xl' : 'text-2xl',
    contentHeight: isMobile ? 'h-[calc(100%-10rem)]' : isTablet ? 'h-[calc(100%-11rem)]' : 'h-[calc(100%-12rem)]'
  }), [isMobile, isTablet]);
  
  // Memoized inline styles
  const cardStyle = useMemo(() => ({
    ...style,
    zIndex,
    transformOrigin: "center center",
    willChange: 'transform, opacity'
  }), [style, zIndex]);
  
  const innerCardStyle = useMemo(() => ({
    background: `linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.9) 100%)`,
    borderColor: project.borderColor,
    backdropFilter: 'blur(24px)',
    boxShadow: `0 25px 50px -12px ${project.shadowColor}, 0 8px 32px 0 ${project.shadowColor}`,
    transform: isHovered && !isMobile ? `scale(1.02)` : 'scale(1)',
    transition: 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94), box-shadow 0.3s ease'
  }), [project.borderColor, project.shadowColor, isHovered, isMobile]);
  
  return (
    <div
      className={`absolute ${cardSizeClass} ${className}`}
      style={cardStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        className="relative backdrop-blur-xl border rounded-2xl sm:rounded-3xl overflow-hidden h-full cursor-pointer"
        style={innerCardStyle}
      >
        {/* Project Image */}
        <div className={`relative ${responsiveClasses.imageHeight} overflow-hidden`}>
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            style={{
              transform: isHovered && !isMobile ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }}
            loading="lazy"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          
          {/* Badges */}
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex gap-2">
            <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-semibold backdrop-blur-md bg-white/20 text-white border border-white/30 shadow-lg">
              {project.category}
            </span>
          </div>
          
          <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
            <span className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-semibold backdrop-blur-md bg-black/40 text-white border border-white/30 shadow-lg">
              {project.year}
            </span>
          </div>
          
          {/* Icon */}
          <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4">
            <div 
              className={`${responsiveClasses.iconSize} rounded-xl sm:rounded-2xl flex items-center justify-center shadow-xl border border-white/20`}
              style={{ 
                background: project.gradient,
                transform: isHovered && !isMobile ? 'rotate(12deg) scale(1.1)' : 'rotate(0deg) scale(1)',
                transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              <IconComponent className={`${responsiveClasses.iconInnerSize} text-white`} />
            </div>
          </div>
        </div>
        
        {/* Card Content */}
        <div className={`p-4 sm:p-6 flex flex-col justify-between ${responsiveClasses.contentHeight}`}>
          <div className="mb-4 sm:mb-6">
            <h3 className={`${responsiveClasses.titleSize} font-bold font-mono mb-2 sm:mb-3 text-white leading-tight`}>
              {project.title}
            </h3>
            
            <p className="text-gray-300 leading-relaxed mb-3 sm:mb-4 text-xs sm:text-sm line-clamp-3">
              {project.description}
            </p>
          </div>
          
          {/* Technologies */}
          <div className="mb-4 sm:mb-6">
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {project.technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs font-medium text-white border shadow-sm"
                  style={{ 
                    backgroundColor: project.bgColor,
                    borderColor: project.borderColor
                  }}
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="text-gray-400 text-xs font-medium px-2 sm:px-3 py-1 sm:py-1.5 bg-gray-800/50 rounded-lg border border-gray-700">
                  +{project.technologies.length - 3} more
                </span>
              )}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-2 sm:gap-3 mt-auto">
            <a
              href={project.githubUrl}
              className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-3 sm:px-4 bg-gray-800/80 hover:bg-gray-700/80 border border-gray-600 hover:border-gray-500 rounded-lg sm:rounded-xl text-gray-200 hover:text-white group transition-all duration-300 shadow-lg"
              style={{
                transform: isHovered && !isMobile ? 'translateY(-2px)' : 'translateY(0px)',
                transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
              }}
            >
              <Github 
                className="w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300"
                style={{ transform: isHovered && !isMobile ? 'rotate(12deg)' : 'rotate(0deg)' }}
              />
              <span className="font-semibold text-xs sm:text-sm">Code</span>
            </a>
            
            <a
              href={project.liveUrl}
              className="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg sm:rounded-xl text-white font-semibold group transition-all duration-300 shadow-lg border border-white/20"
              style={{ 
                background: project.gradient,
                transform: isHovered && !isMobile ? 'translateY(-2px)' : 'translateY(0px)',
                transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                opacity: isHovered && !isMobile ? 0.9 : 1
              }}
            >
              <ExternalLink 
                className="w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300"
                style={{ transform: isHovered && !isMobile ? 'rotate(12deg)' : 'rotate(0deg)' }}
              />
              <span className="text-xs sm:text-sm">Demo</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
});

ProjectCard.displayName = 'ProjectCard';

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsContainerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [deviceType, setDeviceType] = useState({ isMobile: false, isTablet: false });

  // Optimized device detection with debouncing
  const checkDevice = useCallback(() => {
    const width = window.innerWidth;
    setDeviceType({
      isMobile: width < 768,
      isTablet: width >= 768 && width < 1024
    });
  }, []);

  useEffect(() => {
    checkDevice();
    let timeoutId: ReturnType<typeof setTimeout>;
    
    const debouncedResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(checkDevice, 150);
    };
    
    window.addEventListener('resize', debouncedResize);
    return () => {
      window.removeEventListener('resize', debouncedResize);
      clearTimeout(timeoutId);
    };
  }, [checkDevice]);

  // Optimized scroll handler with throttling
  const handleScroll = useCallback(() => {
    if (!cardsContainerRef.current) return;

    const rect = cardsContainerRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    const triggerStart = windowHeight * 0.7;
    const triggerEnd = -windowHeight * 0.3;
    
    let progress = 0;
    
    if (rect.top <= triggerStart && rect.top >= triggerEnd) {
      progress = (triggerStart - rect.top) / (triggerStart - triggerEnd);
    } else if (rect.top < triggerEnd) {
      progress = 1;
    }
    
    const easedProgress = smoothstep(progress);
    setScrollProgress(Math.max(0, Math.min(1, easedProgress)));
  }, []);

  useEffect(() => {
    const smoothScroll = () => {
      handleScroll();
      rafRef.current = requestAnimationFrame(smoothScroll);
    };

    rafRef.current = requestAnimationFrame(smoothScroll);
    
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [handleScroll]);

  // Memoized card transforms for desktop layout
  const cardTransforms = useMemo(() => {
    if (deviceType.isMobile || deviceType.isTablet) return [];
    
    return [
      {
        // Left card
        transform: `translate(calc(-50% - 200px), -50%) translateX(${Math.max(-150, Math.min(150, scrollProgress * -200))}px)`,
        opacity: Math.max(0.4, Math.min(1, scrollProgress * 1.5 + 0.4))
      },
      {
        // Center card
        transform: `translate(-50%, -50%) scale(${1 + (scrollProgress * 0.05)})`,
        opacity: 1
      },
      {
        // Right card
        transform: `translate(calc(-50% + 200px), -50%) translateX(${Math.max(-150, Math.min(150, scrollProgress * 200))}px)`,
        opacity: Math.max(0.4, Math.min(1, scrollProgress * 1.5 + 0.4))
      }
    ];
  }, [scrollProgress, deviceType.isMobile, deviceType.isTablet]);

  const { isMobile, isTablet } = deviceType;

  return (
    <div>
      <section 
        id="projects" 
        ref={containerRef}
        className="min-h-screen relative overflow-hidden"
      >
        <div className="relative z-10 py-8 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20">
            <div className="inline-flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 md:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                <Code className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent font-mono tracking-wider">
                Featured Projects
              </h2>
            </div>
            
            <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed px-4 sm:px-0">
              Innovative solutions showcasing modern development practices and cutting-edge technologies
            </p>
          </div>

          {/* Projects Container */}
          <div 
            ref={cardsContainerRef}
            className={`relative ${isMobile ? 'min-h-[600px]' : isTablet ? 'min-h-[650px]' : 'min-h-[750px]'} flex items-center justify-center overflow-hidden`}
            style={{ perspective: '1000px' }}
          >
            <div className="relative w-full max-w-7xl mx-auto flex items-center justify-center">
              {isMobile || isTablet ? (
                // Mobile & Tablet Layout
                <div className="space-y-6 sm:space-y-8">
                  {PROJECTS.map((project) => (
                    <div key={project.id} className="flex justify-center">
                      <ProjectCard
                        project={project}
                        style={{ position: 'relative', transform: 'none', opacity: 1 }}
                        zIndex={1}
                        isMobile={isMobile}
                        isTablet={isTablet}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                // Desktop Layout
                <div className="relative w-full max-w-[1200px] h-[560px] flex items-center justify-center">
                  {PROJECTS.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      style={{
                        ...cardTransforms[index],
                        left: "50%",
                        top: "50%",
                        transition: 'none'
                      }}
                      zIndex={index === 1 ? 3 : 2}
                      className={`transform-gpu ${index === 1 ? 'shadow-2xl' : ''}`}
                      isMobile={isMobile}
                      isTablet={isTablet}
                    />
                  ))}
                </div>
              )}
            </div>
          
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12 sm:mt-16 md:mt-24 lg:mt-32">
            <button className="group px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 text-white font-semibold rounded-full border border-white/20 hover:border-white/40 transition-all duration-300 transform hover:scale-105 relative overflow-hidden hover:shadow-2xl">
              <span className="relative z-10 flex items-center gap-2 sm:gap-3 text-sm sm:text-base md:text-lg">
                <Code className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 group-hover:rotate-12 transition-transform duration-300" />
                View All Projects
                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 md:w-2 md:h-2 bg-white rounded-full animate-pulse" />
              </span>
              
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
            </button>
          </div>
        </div>
      </section>

      <style>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}