import React, { useState, useEffect, useRef } from 'react';
import { Award, ExternalLink, Shield, Code, Cloud, Database, Globe, Cpu } from 'lucide-react';

const CertificationsSection = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);

  // Single intersection observer that triggers once
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            observer.disconnect(); // Disconnect after first trigger
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -100px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const certifications = [
    {
      id: 'aws-architect',
      title: 'AWS Solutions Architect Professional',
      issuer: 'Amazon Web Services',
      icon: Cloud,
      color: 'from-orange-500 to-yellow-500',
      link: '#'
    },
    {
      id: 'google-cloud',
      title: 'Google Cloud Professional Cloud Architect',
      issuer: 'Google Cloud',
      icon: Globe,
      color: 'from-blue-500 to-green-500',
      link: '#'
    },
    {
      id: 'azure-expert',
      title: 'Microsoft Azure Solutions Architect Expert',
      issuer: 'Microsoft',
      icon: Shield,
      color: 'from-blue-600 to-cyan-500',
      link: '#'
    },
    {
      id: 'kubernetes-admin',
      title: 'Certified Kubernetes Administrator (CKA)',
      issuer: 'Cloud Native Computing Foundation',
      icon: Cpu,
      color: 'from-purple-500 to-pink-500',
      link: '#'
    },
    {
      id: 'react-developer',
      title: 'Meta React Developer Professional',
      issuer: 'Meta (Facebook)',
      icon: Code,
      color: 'from-cyan-500 to-blue-500',
      link: '#'
    },
    {
      id: 'mongodb-developer',
      title: 'MongoDB Certified Developer Associate',
      issuer: 'MongoDB Inc.',
      icon: Database,
      color: 'from-green-500 to-emerald-500',
      link: '#'
    }
  ];

  return (
    <section 
      id="certifications"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 relative overflow-hidden"
    >
      {/* Static Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(147,51,234,0.05)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.05)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(16,185,129,0.03)_0%,transparent_50%)]"></div>
      </div>

      {/* Static Floating Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-[15%] top-[10%] text-white/5">
          <Award size={80} className="animate-pulse" style={{ animationDuration: '8s' }} />
        </div>
        <div className="absolute left-[35%] top-[40%] text-white/5">
          <Shield size={80} className="animate-pulse" style={{ animationDuration: '9s', animationDelay: '0.7s' }} />
        </div>
        <div className="absolute left-[55%] top-[70%] text-white/5">
          <Code size={80} className="animate-pulse" style={{ animationDuration: '10s', animationDelay: '1.4s' }} />
        </div>
        <div className="absolute left-[75%] top-[40%] text-white/5">
          <Cloud size={80} className="animate-pulse" style={{ animationDuration: '11s', animationDelay: '2.1s' }} />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="p-3 rounded-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30">
              <Award className="w-8 h-8 text-blue-400" />
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent font-mono tracking-wider" id='text_heading'>
              Certifications
            </h2>
          </div>
          <p className="text-white/60 max-w-3xl mx-auto text-lg sm:text-xl leading-relaxed">
            Professional certifications and credentials that validate my expertise in 
            <span className="text-blue-400 font-medium"> cloud technologies</span> and 
            <span className="text-purple-400 font-medium"> modern development practices</span>
          </p>
        </div>

        {/* Certifications Grid - Static Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {certifications.map((cert, index) => {
            const IconComponent = cert.icon;
            
            return (
              <div
                key={cert.id}
                className={`certification-card group cursor-pointer transition-all duration-1000 ${
                  hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: hasAnimated ? `${index * 150}ms` : '0ms',
                  willChange: 'auto' // Remove will-change after animation
                }}
              >
                <a 
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  <div className="magic-card relative h-80 sm:h-96 bg-slate-900/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center border border-slate-700/50 backdrop-blur-sm overflow-hidden hover:border-slate-600/70 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                    
                    {/* Content */}
                    <div className="relative z-10 flex flex-col items-center justify-center h-full space-y-6">
                      {/* Icon */}
                      <div
                        className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-r ${cert.color} flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}
                      >
                        <IconComponent className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                      </div>
                      
                      {/* Title */}
                      <div className="space-y-3">
                        <h3 className="text-xl sm:text-2xl font-bold text-white/90 group-hover:text-white transition-colors duration-300 leading-tight">
                          {cert.title}
                        </h3>
                        
                        {/* Issuer */}
                        <p className="text-white/60 group-hover:text-white/80 transition-colors duration-300 font-medium">
                          {cert.issuer}
                        </p>
                      </div>
                      
                      {/* Hover indicator */}
                      <div className="flex items-center gap-2 text-white/40 group-hover:text-white/80 transition-all duration-300 opacity-0 group-hover:opacity-100">
                        <span className="text-sm font-medium">View Certificate</span>
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className={`text-center mt-16 transition-all duration-1000 ${hasAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: hasAnimated ? '900ms' : '0ms' }}>
          <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 hover:scale-105 transition-transform duration-300">
            <button className="px-8 sm:px-12 py-3 sm:py-4 bg-slate-900 text-white font-bold rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-2xl flex items-center gap-3 group">
              <Award className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-sm sm:text-base">View All Credentials</span>
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 group-hover:scale-150 transition-transform duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Optimized CSS for magical card effects */}
      <style jsx>{`
        @property --rotate {
          syntax: "<angle>";
          initial-value: 132deg;
          inherits: false;
        }

        .magic-card::before {
          content: "";
          position: absolute;
          z-index: -1;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          border-radius: 1rem;
          background-image: linear-gradient(
            var(--rotate),
            #5ddcff,
            #3c67e3 43%,
            #4e00c2
          );
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .magic-card::after {
          content: "";
          position: absolute;
          top: 20%;
          left: 0;
          right: 0;
          z-index: -2;
          height: 100%;
          width: 100%;
          margin: 0 auto;
          transform: scale(0.8);
          filter: blur(40px);
          background-image: linear-gradient(
            var(--rotate),
            #5ddcff,
            #3c67e3 43%,
            #4e00c2
          );
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .certification-card:hover .magic-card::before,
        .certification-card:hover .magic-card::after {
          opacity: 1;
          animation: spin 2.5s linear infinite;
        }

        @keyframes spin {
          0% {
            --rotate: 0deg;
          }
          100% {
            --rotate: 360deg;
          }
        }

        /* Ensure smooth scrolling */
        .certification-card {
          transform: translateZ(0);
          backface-visibility: hidden;
        }
      `}</style>
    </section>
  );
};

export default CertificationsSection;