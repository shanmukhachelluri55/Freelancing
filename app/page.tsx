"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  ArrowRight, 
  Code, 
  Database, 
  Server, 
  Smartphone,
  Trophy,
  Calendar,
  ExternalLink,
  Star,
  Users,
  TrendingUp,
  Shield,
  Zap,
  Briefcase,
  Download,
  ChevronDown,
  Globe,
  Rocket,
  Target,
  Award,
  CheckCircle,
  ArrowUpRight,
  Sparkles,
  Play
} from 'lucide-react';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'services', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = [
    { name: 'JavaScript (ES6+)', category: 'Language', icon: <Code className="w-6 h-6" />, level: 95 },
    { name: 'React.js', category: 'Frontend', icon: <Code className="w-6 h-6" />, level: 90 },
    { name: 'Node.js', category: 'Backend', icon: <Server className="w-6 h-6" />, level: 88 },
    { name: 'PostgreSQL', category: 'Database', icon: <Database className="w-6 h-6" />, level: 85 },
    { name: 'Express.js', category: 'Backend', icon: <Server className="w-6 h-6" />, level: 87 },
    { name: 'HTML5 & CSS3', category: 'Frontend', icon: <Code className="w-6 h-6" />, level: 92 },
    { name: 'RESTful APIs', category: 'Integration', icon: <Globe className="w-6 h-6" />, level: 89 },
    { name: 'Git & GitHub', category: 'DevOps', icon: <Github className="w-6 h-6" />, level: 90 }
  ];

  const experiences = [
    {
      title: 'Senior Associate',
      company: 'Cognikey Technologies',
      duration: 'March 2024 - Present',
      location: 'Hyderabad',
      type: 'Full-time',
      achievements: [
        'Reduced transaction errors by 30% with automated billing system',
        'Enhanced workflow efficiency by 30% through role-based dashboards',
        'Decreased stock shortages by 25% with inventory management',
        'Increased digital transactions by 20% via Razorpay integration',
        'Improved financial tracking accuracy by 40%',
        'Boosted customer retention by 15% with loyalty system'
      ]
    },
    {
      title: 'Software Development Intern',
      company: 'Hexagon',
      duration: 'December 2022 - July 2023',
      location: 'Hyderabad',
      type: 'Internship',
      achievements: [
        'Managed 100+ industrial measuring machines',
        'Boosted data visibility by 40%',
        'Enhanced operational control by 25%',
        'Reduced machine downtime by 30%',
        'Improved measurement accuracy by 10%',
        'Increased user engagement by 15%'
      ]
    }
  ];

  const services = [
    {
      title: 'Full-Stack Web Development',
      description: 'End-to-end web application development using modern technologies',
      icon: <Code className="w-8 h-8" />,
      features: ['Custom Web Applications', 'Database Design', 'API Development', 'UI/UX Implementation'],
      popular: false
    },
    {
      title: 'Business Management Solutions',
      description: 'Comprehensive business software for operations and growth',
      icon: <Briefcase className="w-8 h-8" />,
      features: ['Billing Systems', 'Inventory Management', 'Payment Integration', 'Analytics Dashboard'],
      popular: true
    },
    {
      title: 'Performance Optimization',
      description: 'System optimization and scalability improvements',
      icon: <TrendingUp className="w-8 h-8" />,
      features: ['Code Optimization', 'Database Tuning', 'System Architecture', 'Load Testing'],
      popular: false
    },
    {
      title: 'Technical Consulting',
      description: 'Expert guidance on technology and architecture decisions',
      icon: <Shield className="w-8 h-8" />,
      features: ['Technology Assessment', 'Architecture Planning', 'Code Review', 'Best Practices'],
      popular: false
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 relative overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Enhanced Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Shanmukha<span className="text-blue-400">.</span>
            </div>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'experience', 'projects', 'services', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-all duration-300 px-3 py-2 rounded-lg ${
                    activeSection === section 
                      ? 'text-blue-400 bg-blue-500/10' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
            <Button 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
              onClick={() => scrollToSection('contact')}
            >
              Hire Me
            </Button>
          </div>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="mb-6">
              <Badge className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 border-blue-500/30 mb-4">
                <Sparkles className="w-4 h-4 mr-2" />
                Available for Freelance Projects
              </Badge>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
                Shanmukha
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 bg-clip-text text-transparent">
                Chelluri
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-4 max-w-4xl mx-auto leading-relaxed">
              Full-Stack Software Engineer crafting
              <span className="text-blue-400 font-semibold"> scalable web applications</span> and
              <span className="text-purple-400 font-semibold"> business solutions</span>
            </p>
            
            <p className="text-lg text-slate-400 mb-12 max-w-3xl mx-auto">
              Transforming ideas into powerful digital experiences with 2+ years of expertise in React.js, Node.js, and modern web technologies
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105"
                onClick={() => window.open('https://www.shanmukha-chelluri.duckdns.org/', '_blank')}
              >
                <Play className="mr-3 w-5 h-5" />
                View Live Demo
                <ArrowUpRight className="ml-3 w-5 h-5" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-slate-600 text-white hover:bg-slate-800 px-8 py-4 text-lg font-semibold backdrop-blur-sm hover:border-blue-500 transition-all duration-300"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/resume.pdf';
                  link.download = 'Shanmukha_Chelluri_Resume.pdf';
                  link.click();
                }}
              >
                <Download className="mr-3 w-5 h-5" />
                Download Resume
              </Button>
              
              <Button 
                size="lg" 
                variant="ghost" 
                className="text-slate-300 hover:text-white hover:bg-slate-800/50 px-8 py-4 text-lg"
                onClick={() => scrollToSection('contact')}
              >
                Let's Talk
                <ArrowRight className="ml-3 w-5 h-5" />
              </Button>
            </div>
            
            {/* Enhanced Contact Info */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="flex items-center justify-center gap-3 text-slate-400 bg-slate-900/30 backdrop-blur-sm rounded-xl p-4 border border-slate-800/50">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span>Visakhapatnam, AP, India</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-400 bg-slate-900/30 backdrop-blur-sm rounded-xl p-4 border border-slate-800/50">
                <Mail className="w-5 h-5 text-green-400" />
                <span>chellurishanmukha55@gmail.com</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-slate-400 bg-slate-900/30 backdrop-blur-sm rounded-xl p-4 border border-slate-800/50">
                <Phone className="w-5 h-5 text-purple-400" />
                <span>+91 9493308439</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-slate-400" />
        </div>
      </section>

      {/* Enhanced About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 mb-4">
              <Target className="w-4 h-4 mr-2" />
              About Me
            </Badge>
            <h2 className="text-5xl font-bold text-white mb-6">
              Passionate About <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Excellence</span>
            </h2>
            <p className="text-slate-400 max-w-4xl mx-auto text-xl leading-relaxed">
              A results-driven Software Development Engineer with expertise in architecting scalable solutions, 
              optimizing performance, and ensuring system reliability. Passionate about continuous learning, 
              mentorship, and implementing robust testing methodologies for software excellence.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-slate-700/50 backdrop-blur-sm hover:border-yellow-500/50 transition-all duration-300 transform hover:scale-105">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-white text-xl">Experience</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-3xl font-bold text-white mb-2">2+ Years</p>
                <p className="text-slate-400">Professional Development</p>
                <div className="mt-4 flex justify-center">
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full w-4/5"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-slate-700/50 backdrop-blur-sm hover:border-green-500/50 transition-all duration-300 transform hover:scale-105">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-white text-xl">Impact</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-3xl font-bold text-white mb-2">100+</p>
                <p className="text-slate-400">Daily Users Served</p>
                <div className="mt-4 flex justify-center">
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full w-full"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-slate-700/50 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-white text-xl">Performance</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-3xl font-bold text-white mb-2">40%</p>
                <p className="text-slate-400">Efficiency Improvements</p>
                <div className="mt-4 flex justify-center">
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full w-4/5"></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Achievement Highlights */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Award className="w-6 h-6 text-yellow-500 mr-3" />
                Key Achievements
              </h3>
              <div className="space-y-4">
                {[
                  'Reduced transaction errors by 30%',
                  'Enhanced workflow efficiency by 30%',
                  'Improved financial tracking by 40%',
                  'Increased customer retention by 15%'
                ].map((achievement, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-slate-300">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Rocket className="w-6 h-6 text-blue-500 mr-3" />
                What I Bring
              </h3>
              <div className="space-y-4">
                {[
                  'Full-stack development expertise',
                  'Scalable architecture design',
                  'Performance optimization',
                  'Business-focused solutions'
                ].map((skill, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-blue-500 flex-shrink-0" />
                    <span className="text-slate-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 mb-4">
              <Code className="w-4 h-4 mr-2" />
              Technical Skills
            </Badge>
            <h2 className="text-5xl font-bold text-white mb-6">
              Technology <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">Stack</span>
            </h2>
            <p className="text-slate-400 max-w-3xl mx-auto text-xl">
              Comprehensive expertise across the full development stack with modern technologies
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <Card key={index} className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-slate-700/50 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105 group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-blue-400 group-hover:text-blue-300 transition-colors">
                      {skill.icon}
                    </div>
                    <Badge variant="secondary" className="bg-slate-800/50 text-slate-300 text-xs">
                      {skill.category}
                    </Badge>
                  </div>
                  <h3 className="text-white font-semibold mb-3 text-lg">{skill.name}</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Proficiency</span>
                      <span className="text-blue-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-4">
              <Briefcase className="w-4 h-4 mr-2" />
              Professional Journey
            </Badge>
            <h2 className="text-5xl font-bold text-white mb-6">
              Work <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">Experience</span>
            </h2>
          </div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <Card key={index} className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-slate-700/50 backdrop-blur-sm hover:border-green-500/50 transition-all duration-300">
                <CardHeader className="pb-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-white text-2xl">{exp.title}</CardTitle>
                        <Badge className={`${exp.type === 'Full-time' ? 'bg-green-500/20 text-green-300 border-green-500/30' : 'bg-blue-500/20 text-blue-300 border-blue-500/30'}`}>
                          {exp.type}
                        </Badge>
                      </div>
                      <CardDescription className="text-blue-400 font-semibold text-lg">
                        {exp.company} • {exp.location}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400 bg-slate-800/50 px-4 py-2 rounded-lg">
                      <Calendar className="w-5 h-5" />
                      <span className="font-medium">{exp.duration}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {exp.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-slate-800/30 rounded-lg border border-slate-700/30">
                        <Star className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-300">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30 mb-4">
              <Rocket className="w-4 h-4 mr-2" />
              Featured Work
            </Badge>
            <h2 className="text-5xl font-bold text-white mb-6">
              Showcase <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">Project</span>
            </h2>
            <p className="text-slate-400 max-w-3xl mx-auto text-xl">
              Demonstrating expertise through real-world business solutions
            </p>
          </div>
          
          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-slate-700/50 backdrop-blur-sm overflow-hidden relative">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-full blur-2xl"></div>
            
            <CardHeader className="relative z-10 pb-8">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Globe className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-white text-3xl mb-2">Pay Ammu</CardTitle>
                      <CardDescription className="text-slate-300 text-lg">
                        Comprehensive Business Management Platform
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Production Ready
                  </Badge>
                </div>
                <div className="flex gap-4">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
                    onClick={() => window.open('https://www.shanmukha-chelluri.duckdns.org/', '_blank')}
                  >
                    <ExternalLink className="w-5 h-5 mr-2" />
                    Live Demo
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:border-slate-500"
                    onClick={() => window.open('https://github.com/shanmukhachelluri55', '_blank')}
                  >
                    <Github className="w-5 h-5 mr-2" />
                    Source Code
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="relative z-10">
              <p className="text-slate-300 mb-8 leading-relaxed text-lg">
                A high-performance web application featuring responsive React.js UI optimized for 100+ daily users, 
                with secure Node.js backend, PostgreSQL database handling 1000+ monthly transactions, and integrated 
                Razorpay payment system. Built with modern architecture and best practices.
              </p>
              
              {/* Demo Credentials */}
              <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-slate-600/30">
                <h4 className="text-white font-semibold mb-4 flex items-center">
                  <Play className="w-5 h-5 mr-2 text-green-400" />
                  Try Live Demo
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Email:</p>
                    <p className="text-blue-400 font-mono bg-slate-900/50 px-3 py-2 rounded">shanmukhachelluri55@gmail.com</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-1">Password:</p>
                    <p className="text-purple-400 font-mono bg-slate-900/50 px-3 py-2 rounded">Ram@2002</p>
                  </div>
                </div>
              </div>
              
              {/* Performance Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 p-4 rounded-xl border border-green-500/20 text-center">
                  <div className="text-3xl font-bold text-green-400 mb-1">30%</div>
                  <div className="text-sm text-slate-400">Faster Workflows</div>
                </div>
                <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 p-4 rounded-xl border border-blue-500/20 text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-1">25%</div>
                  <div className="text-sm text-slate-400">Fewer Stock Issues</div>
                </div>
                <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 p-4 rounded-xl border border-purple-500/20 text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-1">40%</div>
                  <div className="text-sm text-slate-400">Better Analytics</div>
                </div>
                <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 p-4 rounded-xl border border-yellow-500/20 text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-1">15%</div>
                  <div className="text-sm text-slate-400">Higher Retention</div>
                </div>
              </div>
              
              {/* Tech Stack */}
              <div className="flex flex-wrap gap-3">
                {['React.js', 'Redux', 'Node.js', 'Express.js', 'PostgreSQL', 'Razorpay', 'JWT', 'REST APIs'].map((tech, index) => (
                  <Badge key={index} className="bg-blue-500/20 text-blue-300 border-blue-500/30 px-3 py-1">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Enhanced Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 mb-4">
              <Briefcase className="w-4 h-4 mr-2" />
              Services
            </Badge>
            <h2 className="text-5xl font-bold text-white mb-6">
              What I <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Offer</span>
            </h2>
            <p className="text-slate-400 max-w-3xl mx-auto text-xl">
              Comprehensive development solutions tailored to your business needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className={`bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-slate-700/50 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 relative ${service.popular ? 'ring-2 ring-purple-500/50' : ''}`}>
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="pb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-white text-xl">{service.title}</CardTitle>
                      <CardDescription className="text-slate-300 mt-1">
                        {service.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-300">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full ${service.popular ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700' : 'bg-slate-700 hover:bg-slate-600'} text-white`}
                    onClick={() => scrollToSection('contact')}
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-4">
              <Mail className="w-4 h-4 mr-2" />
              Get In Touch
            </Badge>
            <h2 className="text-5xl font-bold text-white mb-6">
              Let's Build Something <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">Amazing</span>
            </h2>
            <p className="text-slate-400 mb-12 text-xl max-w-3xl mx-auto">
              Ready to bring your project to life? Let's discuss how I can help you achieve your goals with cutting-edge technology and proven expertise.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-slate-700/50 backdrop-blur-sm hover:border-green-500/50 transition-all duration-300 cursor-pointer transform hover:scale-105" onClick={() => window.open('mailto:chellurishanmukha55@gmail.com', '_blank')}>
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-semibold text-xl mb-2">Email Me</h3>
                  <p className="text-slate-300 mb-4">chellurishanmukha55@gmail.com</p>
                  <p className="text-slate-400 text-sm">I'll respond within 24 hours</p>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-slate-700/50 backdrop-blur-sm hover:border-green-500/50 transition-all duration-300 cursor-pointer transform hover:scale-105" onClick={() => window.open('tel:+919493308439', '_blank')}>
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-semibold text-xl mb-2">Call Me</h3>
                  <p className="text-slate-300 mb-4">+91 9493308439</p>
                  <p className="text-slate-400 text-sm">Available 9 AM - 6 PM IST</p>
                </CardContent>
              </Card>
              
              <div className="flex gap-4">
                <Button 
                  size="lg" 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                  onClick={() => window.open('https://www.linkedin.com/in/chelluri-shanmukha-anantha-jayaram-1b7809193/', '_blank')}
                >
                  <Linkedin className="w-5 h-5 mr-2" />
                  LinkedIn
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="flex-1 border-slate-600 text-blue hover:bg-slate-800"
                  onClick={() => window.open('https://github.com/shanmukhachelluri55', '_blank')}
                >
                  <Github className="w-5 h-5 mr-2" />
                  GitHub
                </Button>
              </div>
            </div>
            
            {/* Demo Section */}
            <Card className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center">
                    <Play className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-white text-2xl">Experience Pay Ammu</CardTitle>
                    <CardDescription className="text-slate-300">
                      Try my business management platform with live demo
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm rounded-xl p-6 border border-slate-600/30">
                  <h4 className="text-white font-semibold mb-4 flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-green-400" />
                    Demo Credentials
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-slate-900/50 p-3 rounded-lg">
                      <p className="text-slate-400 text-sm mb-1">Email:</p>
                      <p className="text-blue-400 font-mono text-sm">shanmukhachelluri55@gmail.com</p>
                    </div>
                    <div className="bg-slate-900/50 p-3 rounded-lg">
                      <p className="text-slate-400 text-sm mb-1">Password:</p>
                      <p className="text-purple-400 font-mono text-sm">Ram@2002</p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-slate-800/30 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-400 mb-1">100+</div>
                    <div className="text-xs text-slate-400">Daily Users</div>
                  </div>
                  <div className="bg-slate-800/30 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-400 mb-1">1000+</div>
                    <div className="text-xs text-slate-400">Transactions</div>
                  </div>
                </div>
                
                <Button 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white shadow-lg shadow-green-500/25"
                  onClick={() => window.open('https://www.shanmukha-chelluri.duckdns.org/', '_blank')}
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Launch Demo
                  <ArrowUpRight className="w-5 h-5 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
              Shanmukha<span className="text-blue-400">.</span>
            </div>
            <p className="text-slate-400 mb-6">
              Building the future, one line of code at a time.
            </p>
            <div className="flex justify-center gap-6 mb-8">
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-slate-400 hover:text-white"
                onClick={() => window.open('https://www.linkedin.com/in/chelluri-shanmukha-anantha-jayaram-1b7809193/', '_blank')}
              >
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-slate-400 hover:text-white"
                onClick={() => window.open('https://github.com/shanmukhachelluri55', '_blank')}
              >
                <Github className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-slate-400 hover:text-white"
                onClick={() => window.open('mailto:chellurishanmukha55@gmail.com', '_blank')}
              >
                <Mail className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-slate-500 text-sm">
              © 2025 Shanmukha Chelluri. All rights reserved. • Made with ❤️ using Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}