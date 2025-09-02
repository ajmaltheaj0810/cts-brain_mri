import React, { useState, useEffect } from 'react';
import { Building2, MapPin, Calendar, Code, Award, Users, ChevronDown, Briefcase, Star, TrendingUp } from 'lucide-react';

const ExperienceSection = () => {
  const [expandedItems, setExpandedItems] = useState(new Set());
  const [visibleItems, setVisibleItems] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => new Set([...prev, entry.target.dataset.id]));
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll('[data-id]');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      id: 'senior-dev',
      company: 'Tech Innovations Inc.',
      role: 'Senior Software Developer',
      duration: 'Jan 2023 – Present',
      location: 'San Francisco, CA',
      type: 'Full-time',
      description: 'Leading development of cloud-native applications using modern frameworks. Architecting scalable microservices and mentoring junior developers. Spearheading the migration to containerized infrastructure and implementing DevOps best practices.',
      skills: ['React', 'Node.js', 'AWS', 'TypeScript', 'Docker', 'Kubernetes', 'GraphQL', 'PostgreSQL'],
      achievements: [
        'Reduced application load time by 60% through optimization',
        'Led team of 8 developers on major product redesign',
        'Implemented CI/CD pipeline reducing deployment time by 80%',
        'Mentored 5 junior developers with 100% retention rate'
      ],
      icon: Code,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-950/50 to-cyan-950/30',
      current: true
    },
    {
      id: 'software-dev',
      company: 'Tech Innovations Inc.',
      role: 'Software Developer',
      duration: 'Jun 2021 – Dec 2022',
      location: 'San Francisco, CA',
      type: 'Full-time',
      description: 'Developed full-stack web applications and implemented CI/CD pipelines. Collaborated with cross-functional teams to deliver high-quality software solutions. Focused on performance optimization and user experience improvements.',
      skills: ['JavaScript', 'Python', 'PostgreSQL', 'Redis', 'Jenkins', 'React', 'Django'],
      achievements: [
        'Built 3 major features used by 50K+ users',
        'Improved API response time by 45%',
        'Established code review standards for the team',
        'Contributed to open-source projects'
      ],
      icon: Building2,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-950/50 to-pink-950/30',
      current: false
    },
    {
      id: 'frontend-dev',
      company: 'Digital Solutions Ltd.',
      role: 'Frontend Developer',
      duration: 'Mar 2020 – May 2021',
      location: 'Remote',
      type: 'Contract',
      description: 'Built responsive web applications with modern JavaScript frameworks. Optimized performance and implemented accessibility best practices. Worked closely with designers to create pixel-perfect implementations.',
      skills: ['Vue.js', 'CSS3', 'Webpack', 'Jest', 'Figma', 'SASS', 'JavaScript'],
      achievements: [
        'Delivered 15+ client projects on time',
        'Achieved 98% accessibility compliance score',
        'Reduced bundle size by 35% across all projects',
        'Implemented design system used company-wide'
      ],
      icon: Code,
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'from-emerald-950/50 to-teal-950/30',
      current: false
    },
    {
      id: 'junior-dev',
      company: 'StartupXYZ',
      role: 'Junior Developer',
      duration: 'Aug 2019 – Feb 2020',
      location: 'New York, NY',
      type: 'Full-time',
      description: 'Contributed to early-stage product development and learned agile methodologies. Gained experience in rapid prototyping and user feedback integration. Worked in a fast-paced startup environment.',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'Agile', 'React', 'Node.js'],
      achievements: [
        'Built MVP features for product launch',
        'Participated in user research and testing',
        'Contributed to product roadmap planning',
        'Learned full-stack development fundamentals'
      ],
      icon: Users,
      color: 'from-orange-500 to-red-500',
      bgColor: 'from-orange-950/50 to-red-950/30',
      current: false
    }
  ];

  const toggleExpanded = (id) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.05)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(147,51,234,0.05)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(16,185,129,0.03)_0%,transparent_50%)]"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/20 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400/30 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-emerald-400/20 rounded-full animate-pulse delay-2000"></div>
      </div>
      
      <div className="relative z-10 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        {/* Enhanced Section Header - Mobile Responsive */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30">
              <Briefcase className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" />
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent font-mono tracking-wider">
              Experience
            </h2>
          </div>
          <p className="text-white/60 max-w-4xl mx-auto text-lg sm:text-xl leading-relaxed font-light px-4">
            My professional journey through innovative companies and challenging projects, 
            <span className="text-blue-400 font-medium"> building scalable solutions</span> and 
            <span className="text-purple-400 font-medium"> leading high-performing teams</span>
          </p>
          
          {/* Stats Bar - Mobile Responsive */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 mt-8 sm:mt-12">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1">4+</div>
              <div className="text-white/60 text-xs sm:text-sm font-medium">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-purple-400 mb-1">50+</div>
              <div className="text-white/60 text-xs sm:text-sm font-medium">Projects Delivered</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-1">8</div>
              <div className="text-white/60 text-xs sm:text-sm font-medium">Team Members Led</div>
            </div>
          </div>
        </div>

        {/* Enhanced Timeline Container - Mobile Responsive */}
        <div className="max-w-6xl mx-auto relative">
          {/* Animated Timeline Line - Hidden on mobile, visible on larger screens */}
          <div className="hidden sm:block absolute left-6 lg:left-12 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-blue-500/60 via-purple-500/40 to-transparent">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-400/30 to-purple-400/30 animate-pulse"></div>
          </div>
          
          {experiences.map((experience, index) => {
            const IconComponent = experience.icon;
            const isExpanded = expandedItems.has(experience.id);
            const isVisible = visibleItems.has(experience.id);
            
            return (
              <div 
                key={experience.id} 
                className={`relative mb-8 sm:mb-12 lg:mb-16 transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                data-id={experience.id}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Enhanced Connection Point - Hidden on mobile */}
                <div className="hidden sm:block absolute left-6 lg:left-12 top-8 sm:top-12">
                  {/* Pulsing Outer Ring */}
                  <div className={`absolute inset-0 w-4 h-4 sm:w-6 sm:h-6 rounded-full border-2 border-gradient-to-r ${experience.color} animate-ping opacity-20`}></div>
                  
                  {/* Main Connection Point */}
                  <div 
                    className={`relative w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r ${experience.color} shadow-2xl transition-all duration-500 transform ${
                      isExpanded ? 'scale-150 shadow-blue-500/50' : 'scale-100'
                    }`}
                    style={{
                      boxShadow: isExpanded 
                        ? '0 0 30px rgba(59, 130, 246, 0.8), 0 0 60px rgba(147, 51, 234, 0.4)' 
                        : '0 0 15px rgba(59, 130, 246, 0.4)'
                    }}
                  >
                    <div className="absolute inset-1 rounded-full bg-slate-900"></div>
                    <div className={`absolute inset-2 rounded-full bg-gradient-to-r ${experience.color}`}></div>
                  </div>

                  {/* Branch Connector */}
                  <div className={`absolute left-4 sm:left-6 top-2 sm:top-3 w-12 sm:w-20 h-0.5 bg-gradient-to-r ${experience.color} opacity-60`}>
                    <div className={`absolute inset-0 bg-gradient-to-r ${experience.color} animate-pulse`}></div>
                  </div>
                </div>

                {/* Enhanced Experience Card - Mobile Responsive */}
                <div 
                  className={`sm:ml-20 lg:ml-32 group cursor-pointer transform transition-all duration-500 hover:scale-[1.02] ${
                    isExpanded ? 'scale-[1.01]' : ''
                  }`}
                  onClick={() => toggleExpanded(experience.id)}
                >
                  <div 
                    className={`relative bg-gradient-to-br ${experience.bgColor} backdrop-blur-2xl border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-2xl transition-all duration-500 hover:border-white/20 hover:shadow-3xl ${
                      isExpanded ? 'border-white/25 shadow-3xl' : ''
                    }`}
                    style={{
                      background: `linear-gradient(135deg, rgba(30, 58, 138, 0.12) 0%, rgba(15, 23, 42, 0.8) 100%)`,
                      backdropFilter: 'blur(24px)',
                    }}
                  >
                    {/* Current Position Indicator */}
                    {experience.current && (
                      <div className="absolute -top-2 sm:-top-3 -right-2 sm:-right-3">
                        <div className="bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-2 sm:px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                          <TrendingUp className="w-2 h-2 sm:w-3 sm:h-3" />
                          CURRENT
                        </div>
                      </div>
                    )}

                    {/* Card Header - Mobile Responsive */}
                    <div className="flex items-start justify-between mb-4 sm:mb-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                          <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-r ${experience.color} bg-opacity-20 border border-white/10`}>
                            <IconComponent className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1 font-mono tracking-wide">
                              {experience.company}
                            </h3>
                            <div className={`inline-block px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${experience.color} bg-opacity-20 text-white border border-white/20`}>
                              {experience.type}
                            </div>
                          </div>
                        </div>
                        
                        <h4 className="text-lg sm:text-xl font-semibold text-white/90 mb-2 sm:mb-4 leading-tight">
                          {experience.role}
                        </h4>
                        
                        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4 text-white/60 text-xs sm:text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400" />
                            <span className="font-medium">{experience.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />
                            <span className="font-medium">{experience.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      <button 
                        className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-r ${experience.color} bg-opacity-20 border border-white/20 flex items-center justify-center text-white hover:bg-opacity-30 hover:border-white/30 transition-all duration-300 transform hover:scale-110 ${
                          isExpanded ? 'rotate-180 bg-opacity-30' : ''
                        }`}
                      >
                        <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                      </button>
                    </div>

                    {/* Expanded Content - Mobile Responsive */}
                    {isExpanded && (
                      <div className="mt-4 sm:mt-6 lg:mt-8 pt-4 sm:pt-6 lg:pt-8 border-t border-white/10 animate-in slide-in-from-top-4 duration-500">
                        <p className="text-white/80 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base lg:text-lg font-light">
                          {experience.description}
                        </p>
                        
                        {/* Enhanced Skills - Mobile Responsive Grid */}
                        <div className="mb-6 sm:mb-8">
                          <h5 className="text-white font-bold mb-3 sm:mb-4 text-base sm:text-lg flex items-center gap-2">
                            <Code className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                            Technologies & Skills
                          </h5>
                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                            {experience.skills.map((skill, skillIndex) => (
                              <div
                                key={skill}
                                className={`group relative p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-r ${experience.color} bg-opacity-10 border border-white/10 hover:border-white/25 hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1`}
                                style={{ animationDelay: `${skillIndex * 50}ms` }}
                              >
                                <span className="text-white font-medium text-xs sm:text-sm block text-center">
                                  {skill}
                                </span>
                                <div className={`absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-r ${experience.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        {/* Enhanced Achievements - Mobile Responsive */}
                        <div>
                          <h5 className="text-white font-bold mb-3 sm:mb-4 text-base sm:text-lg flex items-center gap-2">
                            <Award className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                            Key Achievements
                          </h5>
                          <div className="space-y-3 sm:space-y-4">
                            {experience.achievements.map((achievement, achievementIndex) => (
                              <div
                                key={achievementIndex}
                                className={`group relative flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-r ${experience.bgColor} border border-white/10 hover:border-white/20 transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1`}
                                style={{ animationDelay: `${achievementIndex * 100}ms` }}
                              >
                                <div className="flex-shrink-0 mt-1">
                                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 flex items-center justify-center">
                                    <Star className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                                  </div>
                                </div>
                                <div className="flex-1">
                                  <span className="text-white/90 font-medium leading-relaxed text-sm sm:text-base">
                                    {achievement}
                                  </span>
                                </div>
                                <div className={`absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r ${experience.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enhanced Call to Action - Mobile Responsive */}
        <div className="text-center mt-16 sm:mt-20 lg:mt-24">
          <div className="inline-block p-1 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500">
            <button className="px-8 sm:px-12 py-3 sm:py-4 bg-slate-900 text-white font-bold rounded-lg sm:rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center gap-2 sm:gap-3 group text-sm sm:text-base">
              <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform duration-300" />
              View Complete Resume
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 group-hover:scale-150 transition-transform duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in-from-top-4 {
          from {
            opacity: 0;
            transform: translateY(-16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-in {
          animation-fill-mode: both;
        }
        
        .slide-in-from-top-4 {
          animation-name: slide-in-from-top-4;
        }
        
        .duration-500 {
          animation-duration: 500ms;
        }

        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05);
        }
      `}</style>
    </div>
  );
};

export default ExperienceSection;