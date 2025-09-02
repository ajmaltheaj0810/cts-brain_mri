// import React, { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import { GraduationCap, MapPin, Calendar, ChevronDown, BookOpen, Trophy, Star, Users } from 'lucide-react';

// const EducationSection = () => {
//   const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
//   const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const id = (entry.target as HTMLElement).dataset.id;
//             if (id) {
//               setVisibleItems((prev) => new Set([...prev, id]));
//             }
//           }
//         });
//       },
//       { threshold: 0.2 }
//     );

//     const elements = document.querySelectorAll('[data-id]');
//     elements.forEach((el) => observer.observe(el));
//     return () => observer.disconnect();
//   }, []);

//   const education = [
//     {
//       id: 'masters',
//       institution: 'Stanford University',
//       degree: 'Master of Science',
//       field: 'Computer Science & Artificial Intelligence',
//       duration: 'Sep 2019 – Jun 2021',
//       location: 'Stanford, CA',
//       type: 'Full-time',
//       gpa: '3.9/4.0',
//       description: 'Advanced studies in machine learning, neural networks, and distributed systems. Conducted cutting-edge research in deep learning architectures and published papers on AI optimization techniques. Collaborated with industry leaders on real-world AI applications.',
//       courses: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Natural Language Processing', 'Distributed Systems', 'Advanced Algorithms'],
//       achievements: [
//         'Dean\'s List for Academic Excellence',
//         'Graduate Research Assistant - AI Lab',
//         'Published 3 papers in top-tier conferences',
//         'Stanford Graduate Fellowship Recipient',
//         'Teaching Assistant for CS229 Machine Learning',
//       ],
//       projects: [
//         'Developed novel neural architecture for image recognition',
//         'Built distributed training system for large language models',
//         'Created AI-powered recommendation system for e-commerce',
//       ],
//       icon: GraduationCap,
//       color: 'from-purple-600 to-purple-400',
//       current: false,
//     },
//     {
//       id: 'bachelors',
//       institution: 'UC Berkeley',
//       degree: 'Bachelor of Science',
//       field: 'Computer Science & Engineering',
//       duration: 'Aug 2015 – May 2019',
//       location: 'Berkeley, CA',
//       type: 'Full-time',
//       gpa: '3.8/4.0',
//       description: 'Comprehensive foundation in algorithms, data structures, software engineering, and system design. Active participant in hackathons and competitive programming with multiple awards. Strong focus on both theoretical computer science and practical software development.',
//       courses: ['Data Structures & Algorithms', 'Operating Systems', 'Database Systems', 'Software Engineering', 'Computer Networks', 'Discrete Mathematics'],
//       achievements: [
//         'Magna Cum Laude Graduate',
//         'ACM Programming Contest - Regional Winner',
//         'Berkeley Hackathon Champion (2018)',
//         'Undergraduate Teaching Assistant',
//         'Golden Bear Scholar Award',
//       ],
//       projects: [
//         'Built full-stack web application serving 10K+ users',
//         'Developed mobile app with 50K+ downloads',
//         'Created open-source library with 1K+ GitHub stars',
//       ],
//       icon: BookOpen,
//       color: 'from-blue-500 to-cyan-500',
//       current: false,
//     },
//     {
//       id: 'associate',
//       institution: 'Community College of San Francisco',
//       degree: 'Associate of Science',
//       field: 'Mathematics & Computer Science',
//       duration: 'Aug 2013 – May 2015',
//       location: 'San Francisco, CA',
//       type: 'Full-time',
//       gpa: '4.0/4.0',
//       description: 'Built strong mathematical foundation with calculus, linear algebra, and discrete mathematics. Introduction to programming fundamentals and computer science principles. Maintained perfect GPA while working part-time to support education.',
//       courses: ['Calculus I-III', 'Linear Algebra', 'Discrete Mathematics', 'Programming Fundamentals', 'Data Structures', 'Physics'],
//       achievements: [
//         'Valedictorian - Perfect 4.0 GPA',
//         'Phi Theta Kappa Honor Society',
//         'Mathematics Tutor for 50+ students',
//         'Student Government Vice President',
//         'Outstanding Student Award',
//       ],
//       projects: [
//         'Developed tutoring management system',
//         'Created mathematical visualization tools',
//         'Built student portal web application',
//       ],
//       icon: Trophy,
//       color: 'from-green-500 to-emerald-500',
//       current: false,
//     },
//     {
//       id: 'certifications',
//       institution: 'Professional Certifications',
//       degree: 'Continuous Learning',
//       field: 'Cloud Computing & DevOps',
//       duration: '2021 – Present',
//       location: 'Remote/Online',
//       type: 'Part-time',
//       description: 'Committed to lifelong learning through industry certifications and specialized training programs. Focus on cloud architecture, DevOps practices, and emerging technologies to stay current with industry trends.',
//       courses: ['AWS Solutions Architecture', 'Google Cloud Platform', 'Azure Fundamentals', 'Kubernetes Administration', 'Docker Containerization', 'CI/CD Pipelines'],
//       achievements: [
//         'AWS Certified Solutions Architect - Professional',
//         'Google Cloud Professional Cloud Architect',
//         'Microsoft Azure Expert',
//         'Certified Kubernetes Administrator (CKA)',
//         'Docker Certified Associate',
//       ],
//       projects: [
//         'Architected multi-cloud infrastructure for enterprise',
//         'Implemented zero-downtime deployment pipeline',
//         'Built scalable microservices architecture',
//       ],
//       icon: Star,
//       color: 'from-orange-500 to-red-500',
//       current: true,
//     },
//   ];

//   interface EducationItem {
//     id: string;
//     institution: string;
//     degree: string;
//     field: string;
//     duration: string;
//     location: string;
//     type: string;
//     gpa?: string;
//     description: string;
//     courses: string[];
//     achievements: string[];
//     projects: string[];
//     icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
//     color: string;
//     current: boolean;
//   }

//   const toggleExpanded = (id: string) => {
//     setExpandedItems((prev: Set<string>) => {
//       const newSet = new Set(prev);
//       if (newSet.has(id)) newSet.delete(id);
//       else newSet.add(id);
//       return newSet;
//     });
//   };

//   return (
//     <section id="education" className="min-h-screen bg-[#0A0F1D] relative overflow-hidden py-12">
//       {/* Section Header */}
//       <div className="container-responsive text-center mb-12">
//         <div className="inline-flex items-center gap-3 mb-4">
//           <div className="p-3 rounded-2xl bg-gradient-purple bg-opacity-20 border border-white/10">
//             <GraduationCap className="w-8 h-8 text-white" />
//           </div>
//           <h1 className="text-4xl font-bold text-gradient-purple flex items-center gap-2">
//             Education
//           </h1>
//         </div>
//         <p className="text-white/60 mb-6 max-w-lg mx-auto">
//           Academic journey through prestigious institutions and continuous pursuit of knowledge...
//         </p>
//         {/* Stats Bar */}
//         <div className="flex justify-around mb-8">
//           <div className="stat-box">
//             <div className="text-2xl font-bold text-purple-300 mb-1">8+</div>
//             <div>Years Learning</div>
//           </div>
//           <div className="stat-box">
//             <div className="text-2xl font-bold text-purple-300 mb-1">3.9</div>
//             <div>Average GPA</div>
//           </div>
//           <div className="stat-box">
//             <div className="text-2xl font-bold text-purple-300 mb-1">15+</div>
//             <div>Certifications</div>
//           </div>
//         </div>
//       </div>

//       {/* Timeline Container */}
//       <div className="container-responsive relative">
//         <div className="timeline-line"></div>
//         {education.map((edu, index) => {
//           const isExpanded = expandedItems.has(edu.id);
//           const isVisible = visibleItems.has(edu.id);

//           return (
//             <div
//               key={edu.id}
//               className={`relative mb-8 transition-all duration-500 ${
//                 isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
//               }`}
//               data-id={edu.id}
//               style={{ transitionDelay: `${index * 150}ms` }}
//             >
//               <div className="absolute left-4 top-6">
//                 <div className="timeline-dot"></div>
//               </div>
//               <div
//                 className={`ml-12 card-bg group cursor-pointer transition-all duration-300 hover:scale-[1.02]`}
//                 onClick={() => toggleExpanded(edu.id)}
//               >
//                 <div className="flex items-center justify-between p-4">
//                   <div>
//                     <h3 className="text-lg font-semibold text-white">{edu.institution}</h3>
//                     <p className="text-sm text-white/70">{edu.degree}</p>
//                     <p className="text-sm text-white/70">{edu.field}</p>
//                     <div className="flex items-center gap-2 mt-2 text-white/60 text-xs">
//                       <Calendar className="w-3 h-3" />
//                       <span>{edu.duration}</span>
//                       <MapPin className="w-3 h-3" />
//                       <span>{edu.location}</span>
//                       {edu.gpa && (
//                         <span className="ml-2">GPA: {edu.gpa}</span>
//                       )}
//                     </div>
//                   </div>
//                   <button className={`expand-btn ${isExpanded ? 'rotate-180' : ''}`}>
//                     <ChevronDown className="w-4 h-4" />
//                   </button>
//                 </div>
//                 {isExpanded && (
//                   <div className="p-4 text-white/80 text-sm">
//                     <p className="mb-4">{edu.description}</p>
//                     {edu.courses.length > 0 && (
//                       <div className="mb-4">
//                         <h5 className="font-bold mb-2 flex items-center gap-2">
//                           <BookOpen className="w-4 h-4 text-purple-400" />
//                           Key Courses
//                         </h5>
//                         <div className="flex flex-wrap gap-2">
//                           {edu.courses.map((course) => (
//                             <span className="bg-gray-800 px-2 py-1 rounded text-xs">{course}</span>
//                           ))}
//                         </div>
//                       </div>
//                     )}
//                     {edu.achievements.length > 0 && (
//                       <div className="mb-4">
//                         <h5 className="font-bold mb-2 flex items-center gap-2">
//                           <Trophy className="w-4 h-4 text-yellow-400" />
//                           Achievements
//                         </h5>
//                         <ul className="list-disc pl-5">
//                           {edu.achievements.map((achievement) => (
//                             <li key={achievement}>{achievement}</li>
//                           ))}
//                         </ul>
//                       </div>
//                     )}
//                     {edu.projects.length > 0 && (
//                       <div>
//                         <h5 className="font-bold mb-2 flex items-center gap-2">
//                           <Users className="w-4 h-4 text-emerald-400" />
//                           Notable Projects
//                         </h5>
//                         <ul className="list-disc pl-5">
//                           {edu.projects.map((project) => (
//                             <li key={project}>{project}</li>
//                           ))}
//                         </ul>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// };

// export default EducationSection;




import React, { useState, useEffect } from 'react';
import { GraduationCap, MapPin, Calendar, ChevronDown, BookOpen, Trophy, Star, Users, Award, Building2, TrendingUp } from 'lucide-react';

const EducationSection = () => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.id;
            if (id) {
              setVisibleItems((prev) => new Set([...prev, id]));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll('[data-id]');
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const education = [
    {
      id: 'masters',
      institution: 'Stanford University',
      degree: 'Master of Science',
      field: 'Computer Science & Artificial Intelligence',
      duration: 'Sep 2019 – Jun 2021',
      location: 'Stanford, CA',
      type: 'Full-time',
      gpa: '3.9/4.0',
      description: 'Advanced studies in machine learning, neural networks, and distributed systems. Conducted cutting-edge research in deep learning architectures and published papers on AI optimization techniques. Collaborated with industry leaders on real-world AI applications.',
      courses: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Natural Language Processing', 'Distributed Systems', 'Advanced Algorithms'],
      achievements: [
        'Dean\'s List for Academic Excellence',
        'Graduate Research Assistant - AI Lab',
        'Published 3 papers in top-tier conferences',
        'Stanford Graduate Fellowship Recipient',
        'Teaching Assistant for CS229 Machine Learning',
      ],
      projects: [
        'Developed novel neural architecture for image recognition',
        'Built distributed training system for large language models',
        'Created AI-powered recommendation system for e-commerce',
      ],
      icon: GraduationCap,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-950/50 to-pink-950/30',
      current: true,
    },
    {
      id: 'bachelors',
      institution: 'UC Berkeley',
      degree: 'Bachelor of Science',
      field: 'Computer Science & Engineering',
      duration: 'Aug 2015 – May 2019',
      location: 'Berkeley, CA',
      type: 'Full-time',
      gpa: '3.8/4.0',
      description: 'Comprehensive foundation in algorithms, data structures, software engineering, and system design. Active participant in hackathons and competitive programming with multiple awards. Strong focus on both theoretical computer science and practical software development.',
      courses: ['Data Structures & Algorithms', 'Operating Systems', 'Database Systems', 'Software Engineering', 'Computer Networks', 'Discrete Mathematics'],
      achievements: [
        'Magna Cum Laude Graduate',
        'ACM Programming Contest - Regional Winner',
        'Berkeley Hackathon Champion (2018)',
        'Undergraduate Teaching Assistant',
        'Golden Bear Scholar Award',
      ],
      projects: [
        'Built full-stack web application serving 10K+ users',
        'Developed mobile app with 50K+ downloads',
        'Created open-source library with 1K+ GitHub stars',
      ],
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-950/50 to-cyan-950/30',
      current: false,
    },
    {
      id: 'associate',
      institution: 'Community College of San Francisco',
      degree: 'Associate of Science',
      field: 'Mathematics & Computer Science',
      duration: 'Aug 2013 – May 2015',
      location: 'San Francisco, CA',
      type: 'Full-time',
      gpa: '4.0/4.0',
      description: 'Built strong mathematical foundation with calculus, linear algebra, and discrete mathematics. Introduction to programming fundamentals and computer science principles. Maintained perfect GPA while working part-time to support education.',
      courses: ['Calculus I-III', 'Linear Algebra', 'Discrete Mathematics', 'Programming Fundamentals', 'Data Structures', 'Physics'],
      achievements: [
        'Valedictorian - Perfect 4.0 GPA',
        'Phi Theta Kappa Honor Society',
        'Mathematics Tutor for 50+ students',
        'Student Government Vice President',
        'Outstanding Student Award',
      ],
      projects: [
        'Developed tutoring management system',
        'Created mathematical visualization tools',
        'Built student portal web application',
      ],
      icon: Trophy,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-950/50 to-emerald-950/30',
      current: false,
    },
    {
      id: 'certifications',
      institution: 'Professional Certifications',
      degree: 'Continuous Learning',
      field: 'Cloud Computing & DevOps',
      duration: '2021 – Present',
      location: 'Remote/Online',
      type: 'Part-time',
      description: 'Committed to lifelong learning through industry certifications and specialized training programs. Focus on cloud architecture, DevOps practices, and emerging technologies to stay current with industry trends.',
      courses: ['AWS Solutions Architecture', 'Google Cloud Platform', 'Azure Fundamentals', 'Kubernetes Administration', 'Docker Containerization', 'CI/CD Pipelines'],
      achievements: [
        'AWS Certified Solutions Architect - Professional',
        'Google Cloud Professional Cloud Architect',
        'Microsoft Azure Expert',
        'Certified Kubernetes Administrator (CKA)',
        'Docker Certified Associate',
      ],
      projects: [
        'Architected multi-cloud infrastructure for enterprise',
        'Implemented zero-downtime deployment pipeline',
        'Built scalable microservices architecture',
      ],
      icon: Star,
      color: 'from-orange-500 to-red-500',
      bgColor: 'from-orange-950/50 to-red-950/30',
      current: false,
    },
  ];

  const toggleExpanded = (id: string) => {
    setExpandedItems((prev: Set<string>) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  return (
    <div id='education' className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(168,85,247,0.08)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.06)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(16,185,129,0.04)_0%,transparent_50%)]"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400/20 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-blue-400/30 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-emerald-400/20 rounded-full animate-pulse delay-2000"></div>
      </div>
      
      <div className="relative z-10 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        {/* Enhanced Section Header - Mobile Responsive */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-400/30">
              <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent font-mono tracking-wider">
              Education
            </h2>
          </div>
          <p className="text-white/60 max-w-4xl mx-auto text-lg sm:text-xl leading-relaxed font-light px-4">
            Academic journey through prestigious institutions and continuous pursuit of knowledge,
            <span className="text-purple-400 font-medium"> building strong foundations</span> and 
            <span className="text-blue-400 font-medium"> advancing expertise</span>
          </p>
          
          {/* Stats Bar - Mobile Responsive */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 mt-8 sm:mt-12">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-purple-400 mb-1">8+</div>
              <div className="text-white/60 text-xs sm:text-sm font-medium">Years Learning</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1">3.9</div>
              <div className="text-white/60 text-xs sm:text-sm font-medium">Average GPA</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-1">15+</div>
              <div className="text-white/60 text-xs sm:text-sm font-medium">Certifications</div>
            </div>
          </div>
        </div>

        {/* Enhanced Timeline Container - Mobile Responsive */}
        <div className="max-w-6xl mx-auto relative">
          {/* Animated Timeline Line - Hidden on mobile, visible on larger screens */}
          <div className="hidden sm:block absolute left-6 lg:left-12 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-purple-500/60 via-blue-500/40 to-transparent">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-400/30 to-blue-400/30 animate-pulse"></div>
          </div>
          
          {education.map((edu, index) => {
            const IconComponent = edu.icon;
            const isExpanded = expandedItems.has(edu.id);
            const isVisible = visibleItems.has(edu.id);
            
            return (
              <div 
                key={edu.id} 
                className={`relative mb-8 sm:mb-12 lg:mb-16 transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                data-id={edu.id}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Enhanced Connection Point - Hidden on mobile */}
                <div className="hidden sm:block absolute left-6 lg:left-12 top-8 sm:top-12">
                  {/* Pulsing Outer Ring */}
                  <div className={`absolute inset-0 w-4 h-4 sm:w-6 sm:h-6 rounded-full border-2 bg-gradient-to-r ${edu.color} animate-ping opacity-20`}></div>
                  
                  {/* Main Connection Point */}
                  <div 
                    className={`relative w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r ${edu.color} shadow-2xl transition-all duration-500 transform ${
                      isExpanded ? 'scale-150 shadow-purple-500/50' : 'scale-100'
                    }`}
                    style={{
                      boxShadow: isExpanded 
                        ? '0 0 30px rgba(168, 85, 247, 0.8), 0 0 60px rgba(59, 130, 246, 0.4)' 
                        : '0 0 15px rgba(168, 85, 247, 0.4)'
                    }}
                  >
                    <div className="absolute inset-1 rounded-full bg-slate-900"></div>
                    <div className={`absolute inset-2 rounded-full bg-gradient-to-r ${edu.color}`}></div>
                  </div>

                  {/* Branch Connector */}
                  <div className={`absolute left-4 sm:left-6 top-2 sm:top-3 w-12 sm:w-20 h-0.5 bg-gradient-to-r ${edu.color} opacity-60`}>
                    <div className={`absolute inset-0 bg-gradient-to-r ${edu.color} animate-pulse`}></div>
                  </div>
                </div>

                {/* Enhanced Education Card - Mobile Responsive */}
                <div 
                  className={`sm:ml-20 lg:ml-32 group cursor-pointer transform transition-all duration-500 hover:scale-[1.02] ${
                    isExpanded ? 'scale-[1.01]' : ''
                  }`}
                  onClick={() => toggleExpanded(edu.id)}
                >
                  <div 
                    className={`relative bg-gradient-to-br ${edu.bgColor} backdrop-blur-2xl border border-white/10 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-2xl transition-all duration-500 hover:border-white/20 hover:shadow-3xl ${
                      isExpanded ? 'border-white/25 shadow-3xl' : ''
                    }`}
                    style={{
                      background: `linear-gradient(135deg, rgba(88, 28, 135, 0.12) 0%, rgba(15, 23, 42, 0.8) 100%)`,
                      backdropFilter: 'blur(24px)',
                    }}
                  >
                    {/* Current Learning Indicator */}
                    {edu.current && (
                      <div className="absolute -top-2 sm:-top-3 -right-2 sm:-right-3">
                        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-2 sm:px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                          <TrendingUp className="w-2 h-2 sm:w-3 sm:h-3" />
                          CURRENT
                        </div>
                      </div>
                    )}

                    {/* Card Header - Mobile Responsive */}
                    <div className="flex items-start justify-between mb-4 sm:mb-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                          <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-r ${edu.color} bg-opacity-20 border border-white/10`}>
                            <IconComponent className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-1 font-mono tracking-wide">
                              {edu.institution}
                            </h3>
                            <div className={`inline-block px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${edu.color} bg-opacity-20 text-white border border-white/20`}>
                              {edu.type}
                            </div>
                          </div>
                        </div>
                        
                        <h4 className="text-lg sm:text-xl font-semibold text-white/90 mb-1 leading-tight">
                          {edu.degree}
                        </h4>
                        <p className="text-white/70 text-sm sm:text-base mb-2 sm:mb-4">
                          {edu.field}
                        </p>
                        
                        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4 text-white/60 text-xs sm:text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />
                            <span className="font-medium">{edu.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400" />
                            <span className="font-medium">{edu.location}</span>
                          </div>
                          {edu.gpa && (
                            <div className="flex items-center gap-2">
                              <Trophy className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                              <span className="font-medium">GPA: {edu.gpa}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <button 
                        className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-r ${edu.color} bg-opacity-20 border border-white/20 flex items-center justify-center text-white hover:bg-opacity-30 hover:border-white/30 transition-all duration-300 transform hover:scale-110 ${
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
                          {edu.description}
                        </p>
                        
                        {/* Enhanced Courses - Mobile Responsive Grid */}
                        {edu.courses.length > 0 && (
                          <div className="mb-6 sm:mb-8">
                            <h5 className="text-white font-bold mb-3 sm:mb-4 text-base sm:text-lg flex items-center gap-2">
                              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                              Key Courses
                            </h5>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                              {edu.courses.map((course, courseIndex) => (
                                <div
                                  key={course}
                                  className={`group relative p-2 sm:p-3 rounded-lg sm:rounded-xl bg-gradient-to-r ${edu.color} bg-opacity-10 border border-white/10 hover:border-white/25 hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1`}
                                  style={{ animationDelay: `${courseIndex * 50}ms` }}
                                >
                                  <span className="text-white font-medium text-xs sm:text-sm block text-center">
                                    {course}
                                  </span>
                                  <div className={`absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-r ${edu.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {/* Enhanced Achievements - Mobile Responsive */}
                        {edu.achievements.length > 0 && (
                          <div className="mb-6 sm:mb-8">
                            <h5 className="text-white font-bold mb-3 sm:mb-4 text-base sm:text-lg flex items-center gap-2">
                              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                              Achievements
                            </h5>
                            <div className="space-y-3 sm:space-y-4">
                              {edu.achievements.map((achievement, achievementIndex) => (
                                <div
                                  key={achievementIndex}
                                  className={`group relative flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-r ${edu.bgColor} border border-white/10 hover:border-white/20 transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1`}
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
                                  <div className={`absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r ${edu.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Enhanced Projects - Mobile Responsive */}
                        {edu.projects.length > 0 && (
                          <div>
                            <h5 className="text-white font-bold mb-3 sm:mb-4 text-base sm:text-lg flex items-center gap-2">
                              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
                              Notable Projects
                            </h5>
                            <div className="space-y-3 sm:space-y-4">
                              {edu.projects.map((project, projectIndex) => (
                                <div
                                  key={projectIndex}
                                  className={`group relative flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-r ${edu.bgColor} border border-white/10 hover:border-white/20 transition-all duration-300 transform hover:scale-[1.02] hover:-translate-y-1`}
                                  style={{ animationDelay: `${projectIndex * 100}ms` }}
                                >
                                  <div className="flex-shrink-0 mt-1">
                                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-emerald-400 to-blue-400 flex items-center justify-center">
                                      <Building2 className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                                    </div>
                                  </div>
                                  <div className="flex-1">
                                    <span className="text-white/90 font-medium leading-relaxed text-sm sm:text-base">
                                      {project}
                                    </span>
                                  </div>
                                  <div className={`absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r ${edu.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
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
          <div className="inline-block p-1 rounded-xl sm:rounded-2xl bg-gradient-to-r from-purple-500 via-blue-500 to-emerald-500">
            <button className="px-8 sm:px-12 py-3 sm:py-4 bg-slate-900 text-white font-bold rounded-lg sm:rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center gap-2 sm:gap-3 group text-sm sm:text-base">
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform duration-300" />
              View Academic Transcript
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 group-hover:scale-150 transition-transform duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      <style>{`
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

export default EducationSection;