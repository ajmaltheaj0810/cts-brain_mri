import React, { useState, useEffect, useRef } from 'react';
import { Trophy, Award, Star, Medal, Crown, Target, ChevronLeft, ChevronRight, Calendar, MapPin } from 'lucide-react';

const AchievementsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const achievements = [
    {
      id: 1,
      title: "Tech Innovation Award 2024",
      category: "Industry Recognition",
      description: "Recognized for developing groundbreaking AI-powered analytics platform that revolutionized business intelligence for Fortune 500 companies.",
      icon: Crown,
      date: "March 2024",
      location: "San Francisco, CA",
      organization: "Tech Innovation Summit",
      gradient: "from-yellow-500 to-orange-500",
      bgGradient: "from-yellow-500/20 to-orange-500/20",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
      stats: ["500+ Companies", "2M+ Users", "99.9% Uptime"]
    },
    {
      id: 2,
      title: "Full-Stack Developer Certification",
      category: "Professional Development",
      description: "Achieved advanced certification in modern web development technologies including React, Node.js, and cloud architecture with perfect scores.",
      icon: Medal,
      date: "January 2024",
      location: "Remote",
      organization: "Google Cloud Platform",
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-500/20 to-cyan-500/20",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
      stats: ["100% Score", "Top 1%", "Expert Level"]
    },
    {
      id: 3,
      title: "Open Source Contributor of the Year",
      category: "Community Impact",
      description: "Contributed to 50+ open source projects with over 10,000 GitHub stars and helped mentor 100+ developers in the community.",
      icon: Star,
      date: "December 2023",
      location: "Global",
      organization: "GitHub Community",
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-500/20 to-pink-500/20",
      image: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800",
      stats: ["50+ Projects", "10K+ Stars", "100+ Mentees"]
    },
    {
      id: 4,
      title: "Hackathon Grand Prize Winner",
      category: "Competition",
      description: "Led a team of 5 developers to victory in the largest tech hackathon, building an innovative solution for sustainable technology.",
      icon: Trophy,
      date: "September 2023",
      location: "New York, NY",
      organization: "TechCrunch Disrupt",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-500/20 to-emerald-500/20",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800",
      stats: ["1st Place", "500+ Teams", "$50K Prize"]
    },
    {
      id: 5,
      title: "Technical Leadership Excellence",
      category: "Leadership",
      description: "Successfully led cross-functional teams of 20+ members, delivering 15 major projects on time and under budget with 98% client satisfaction.",
      icon: Target,
      date: "August 2023",
      location: "San Francisco, CA",
      organization: "Tech Innovations Inc.",
      gradient: "from-red-500 to-rose-500",
      bgGradient: "from-red-500/20 to-rose-500/20",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
      stats: ["20+ Team Members", "15 Projects", "98% Satisfaction"]
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % achievements.length);
      }, 4000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAutoPlaying, achievements.length]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev + 1) % achievements.length);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev - 1 + achievements.length) % achievements.length);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  interface Achievement {
    id: number;
    title: string;
    category: string;
    description: string;
    icon: React.ComponentType<{ className?: string; size?: number }>;
    date: string;
    location: string;
    organization: string;
    gradient: string;
    bgGradient: string;
    image: string;
    stats: string[];
  }

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentSlide(index);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const currentAchievement = achievements[currentSlide];
  const IconComponent = currentAchievement.icon;

  return (
    <section id="achievements" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 relative overflow-hidden">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(234,179,8,0.05)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(147,51,234,0.05)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,rgba(16,185,129,0.03)_0%,transparent_50%)]"></div>
      </div>

      {/* Floating Achievement Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[Trophy, Award, Star, Medal, Crown].map((Icon, index) => (
          <div
            key={index}
            className="absolute text-white/5 animate-pulse"
            style={{
              left: `${20 + index * 15}%`,
              top: `${10 + (index % 3) * 30}%`,
              animationDelay: `${index * 0.5}s`,
              animationDuration: `${6 + index}s`
            }}
          >
            <Icon size={window.innerWidth < 640 ? 40 : window.innerWidth < 1024 ? 50 : 60} />
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
          <div className="inline-flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-400/30">
              <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-400" />
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent font-mono tracking-wider">
              Achievements
            </h2>
          </div>
          <p className="text-white/60 max-w-3xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed px-4 sm:px-0">
            Milestones and recognitions that mark my journey of 
            <span className="text-yellow-400 font-medium"> innovation</span> and 
            <span className="text-orange-400 font-medium"> excellence</span>
          </p>
        </div>

        {/* Main Slider Container */}
        <div className="relative">
          <div className="flex items-center justify-center">
            <div className="w-full max-w-6xl mx-auto relative">
              
              {/* Achievement Card */}
              <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-6 sm:space-y-8 order-2 lg:order-1 px-4 sm:px-0">
                  {/* Category Badge */}
                  <div className={`inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r ${currentAchievement.bgGradient} border border-white/20 backdrop-blur-sm`}>
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    <span className="text-white font-medium text-xs sm:text-sm">{currentAchievement.category}</span>
                  </div>

                  {/* Title */}
                  <h3 className={`text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r ${currentAchievement.gradient} bg-clip-text text-transparent leading-tight`}>
                    {currentAchievement.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                    {currentAchievement.description}
                  </p>

                  {/* Details */}
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center gap-2 sm:gap-3 text-white/60 text-sm sm:text-base">
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                      <span className="font-medium">{currentAchievement.date}</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 text-white/60 text-sm sm:text-base">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" />
                      <span className="font-medium">{currentAchievement.location}</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 text-white/60 text-sm sm:text-base">
                      <Award className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
                      <span className="font-medium">{currentAchievement.organization}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                    {currentAchievement.stats.map((stat, index) => (
                      <div
                        key={index}
                        className={`text-center p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-r ${currentAchievement.bgGradient} border border-white/10 backdrop-blur-sm`}
                      >
                        <div className="text-white font-bold text-base sm:text-lg">{stat}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Image */}
                <div className="relative order-1 lg:order-2 px-4 sm:px-0">
                  <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-2xl sm:rounded-3xl overflow-hidden">
                    <img
                      src={currentAchievement.image}
                      alt={currentAchievement.title}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${currentAchievement.gradient} opacity-30`} />
                    
                    {/* Floating Icon */}
                    <div className={`absolute top-4 sm:top-6 right-4 sm:right-6 w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-r ${currentAchievement.gradient} flex items-center justify-center shadow-2xl animate-pulse`}>
                      <IconComponent className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-2 sm:left-4 lg:-left-16 top-1/2 transform -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 group shadow-lg z-10"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 group-hover:-translate-x-1 transition-transform duration-300" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-2 sm:right-4 lg:-right-16 top-1/2 transform -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all duration-300 group shadow-lg z-10"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="mt-8 sm:mt-12">
          <div className="flex justify-center gap-2 sm:gap-3">
            {achievements.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-8 sm:w-12 h-2 sm:h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? `bg-gradient-to-r ${currentAchievement.gradient} shadow-lg`
                    : 'bg-white/20 hover:bg-white/40'
                }`}
              >
                <span className="sr-only">Go to slide {index + 1}</span>
              </button>
            ))}
          </div>
          
          {/* Auto-play indicator */}
          <div className="flex justify-center mt-3 sm:mt-4">
            <div className="flex items-center gap-2 text-white/60 text-xs sm:text-sm">
              <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${isAutoPlaying ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`} />
              <span>{isAutoPlaying ? 'Auto-playing' : 'Paused'}</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default AchievementsSection;