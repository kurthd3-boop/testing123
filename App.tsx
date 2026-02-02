import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  Search, 
  Globe, 
  Mail, 
  MessageSquare, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  ArrowRight,
  Settings,
  Share2,
  CheckCircle2,
  Menu,
  X,
  Zap,
  BarChart3,
  Bot,
  Play,
  MapPin,
  Cpu,
  MousePointer2,
  Target,
  Users,
  DollarSign,
  Gift,
  HelpCircle,
  Video,
  Layers,
  Award,
  TrendingUp,
  Briefcase,
  ShieldCheck,
  Camera,
  Layout,
  Star,
  Package,
  PieChart,
  Megaphone,
  Monitor,
  CalendarDays,
  Scale,
  CreditCard,
  FileCheck,
  Users2,
  Palette,
  Type as TypeIcon,
  Image as ImageIcon,
  Database,
  Link2,
  Volume2,
  Film,
  Scissors,
  Smartphone,
  Mic2,
  HardDrive,
  FileText,
  Stamp,
  Activity,
  Code2,
  Headphones,
  UserPlus,
  Coins,
  Clock,
  Lock,
  MessageCircle,
  Smartphone as PhoneIcon,
  Navigation,
  RefreshCw,
  SearchCode,
  LineChart,
  Sparkles,
  Smartphone as Phone,
  Coffee,
  Mic,
  Clapperboard,
  Waves
} from 'lucide-react';

// --- Constants ---
const LOGO_URL = "https://assets.cdn.filesafe.space/EAKg2n7fXsYUNm0e9jX2/media/689a0d92d7fbaf3e51ab6c16.png";

// --- Types ---
type Page = 'home' | 'about' | 'team' | 'affiliate' | 'sales-partner' | 'services' | 'ai-websites' | 'ai-appointments' | 'business-referral' | 'brand-design' | 'crm-integrations' | 'event-coverage' | 'graphics-print' | 'high-level-services' | 'virtual-assistant' | 'imessage-business' | 'local-seo' | 'paid-ads' | 'social-media' | 'studio-rental' | 'contact' | 'webinar';

// --- Sub-components ---

const Header = ({ setPage, currentPage }: { setPage: (p: Page) => void, currentPage: Page }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (p: Page) => {
    setPage(p);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl py-3 border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center cursor-pointer" onClick={() => navigate('home')}>
          <div className="relative group">
             <div className="absolute -inset-2 bg-blue-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
             <div className="w-16 h-16 flex items-center justify-center relative overflow-hidden">
                <img src={LOGO_URL} alt="Marketing Inventors Logo" className="w-full h-full object-contain brightness-0 invert" />
             </div>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-10 text-[13px] font-bold uppercase tracking-[0.15em]">
          <button onClick={() => navigate('home')} className={`hover:text-blue-400 transition-colors ${currentPage === 'home' ? 'text-blue-400' : ''}`}>Home</button>
          
          <div className="group relative cursor-pointer">
            <span className={`flex items-center gap-1 hover:text-blue-400 transition-colors ${(currentPage === 'about' || currentPage === 'team' || currentPage === 'affiliate' || currentPage === 'sales-partner') ? 'text-blue-400' : ''}`}>
              About <ChevronDown size={14} />
            </span>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 hidden group-hover:block animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="glass p-4 rounded-2xl w-64 flex flex-col gap-3">
                <button onClick={() => navigate('about')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">About Us</button>
                <button onClick={() => navigate('team')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Our Team</button>
                <button onClick={() => navigate('affiliate')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Affiliate Program</button>
                <button onClick={() => navigate('sales-partner')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Sales Partner Program</button>
              </div>
            </div>
          </div>

          <div className="group relative cursor-pointer">
            <span className={`flex items-center gap-1 hover:text-blue-400 transition-colors ${(currentPage === 'services' || currentPage === 'ai-websites' || currentPage === 'ai-appointments' || currentPage === 'business-referral' || currentPage === 'brand-design' || currentPage === 'crm-integrations' || currentPage === 'event-coverage' || currentPage === 'graphics-print' || currentPage === 'high-level-services' || currentPage === 'virtual-assistant' || currentPage === 'imessage-business' || currentPage === 'local-seo' || currentPage === 'paid-ads' || currentPage === 'social-media' || currentPage === 'studio-rental') ? 'text-blue-400' : ''}`}>
              Services <ChevronDown size={14} />
            </span>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 hidden group-hover:block animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="glass p-4 rounded-2xl w-72 flex flex-col gap-3 overflow-y-auto max-h-[80vh]">
                <button onClick={() => navigate('services')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">All Services Overview</button>
                <button onClick={() => navigate('paid-ads')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Paid Ads Management</button>
                <button onClick={() => navigate('social-media')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Social Media Management</button>
                <button onClick={() => navigate('studio-rental')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">San Jose Studio Rental</button>
                <button onClick={() => navigate('ai-websites')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">AI Powered Websites</button>
                <button onClick={() => navigate('ai-appointments')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">AI Booking Systems</button>
                <button onClick={() => navigate('local-seo')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Local SEO Management</button>
                <button onClick={() => navigate('imessage-business')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">iMessage for Business</button>
                <button onClick={() => navigate('crm-integrations')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">CRM & Integrations</button>
                <button onClick={() => navigate('high-level-services')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">HighLevel Services</button>
                <button onClick={() => navigate('virtual-assistant')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Virtual Assistants</button>
                <button onClick={() => navigate('event-coverage')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Event Coverage</button>
                <button onClick={() => navigate('graphics-print')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Graphics & Print</button>
                <button onClick={() => navigate('brand-design')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Brand Identity & Logo</button>
                <button onClick={() => navigate('business-referral')} className="text-left text-[11px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Business Referrals</button>
              </div>
            </div>
          </div>
          
          <button onClick={() => navigate('contact')} className={`hover:text-blue-400 transition-colors ${currentPage === 'contact' ? 'text-blue-400' : ''}`}>Contact</button>
          <button onClick={() => navigate('webinar')} className="bg-white text-black px-6 py-3 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300 shadow-xl shadow-white/5">
            Register For Live AI Webinar
          </button>
        </nav>

        <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-b border-white/10 p-8 flex flex-col gap-6 animate-in slide-in-from-top-4 duration-300 h-screen overflow-y-auto pb-24">
          <button onClick={() => navigate('home')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Home</button>
          <button onClick={() => navigate('about')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">About Us</button>
          <button onClick={() => navigate('team')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Our Team</button>
          <button onClick={() => navigate('affiliate')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Affiliate Program</button>
          <button onClick={() => navigate('sales-partner')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Sales Partners</button>
          <button onClick={() => navigate('services')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Services Overview</button>
          <button onClick={() => navigate('paid-ads')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Paid Ads Management</button>
          <button onClick={() => navigate('social-media')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Social Media Management</button>
          <button onClick={() => navigate('studio-rental')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase text-blue-400">San Jose Studio Rental</button>
          <button onClick={() => navigate('ai-websites')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">AI Powered Websites</button>
          <button onClick={() => navigate('ai-appointments')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">AI Booking Systems</button>
          <button onClick={() => navigate('local-seo')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Local SEO Management</button>
          <button onClick={() => navigate('imessage-business')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">iMessage for Business</button>
          <button onClick={() => navigate('crm-integrations')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">CRM & Integrations</button>
          <button onClick={() => navigate('high-level-services')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">HighLevel Services</button>
          <button onClick={() => navigate('virtual-assistant')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Virtual Assistants</button>
          <button onClick={() => navigate('event-coverage')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Event Coverage</button>
          <button onClick={() => navigate('graphics-print')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Graphics & Print</button>
          <button onClick={() => navigate('brand-design')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Brand Identity & Design</button>
          <button onClick={() => navigate('business-referral')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Business Referrals</button>
          <button onClick={() => navigate('contact')} className="text-xl font-bold border-b border-white/5 pb-4 text-left uppercase">Contact</button>
          <button onClick={() => navigate('webinar')} className="bg-blue-600 text-center py-4 rounded-xl font-bold uppercase tracking-widest">Register For Webinar</button>
        </div>
      )}
    </header>
  );
};

// --- Page Components ---

// Added CorePillars component fix for line 225
const CorePillars = () => (
  <section className="py-24 relative overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-12">
        {[
          { icon: <Zap className="text-blue-500" size={40} />, title: "Hyper-Automation", desc: "We replace repetitive tasks with intelligent AI systems that work 24/7." },
          { icon: <BarChart3 className="text-blue-500" size={40} />, title: "Data-First Strategy", desc: "No guesswork. We use advanced analytics to drive every marketing decision." },
          { icon: <Sparkles className="text-blue-500" size={40} />, title: "Creative Innovation", desc: "Scroll-stopping content designed to build authority and drive conversions." }
        ].map((pillar, i) => (
          <div key={i} className="glass p-10 rounded-[3rem] border-white/5 group hover:border-blue-500/30 transition-all duration-500">
            <div className="mb-8">{pillar.icon}</div>
            <h3 className="text-2xl font-black uppercase mb-4 tracking-tighter">{pillar.title}</h3>
            <p className="text-gray-400 font-medium leading-relaxed">{pillar.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Added ServicesGrid component fix for line 226
const ServicesGrid = () => (
  <section className="py-24 bg-[#050505]">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-4xl md:text-6xl font-black mb-16 uppercase tracking-tighter">Our Ecosystem of <span className="text-blue-500">Solutions</span></h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: <Bot />, title: "AI Booking Agents", desc: "Automated appointment setting." },
          { icon: <Globe />, title: "SEO Domination", desc: "Own the local search results." },
          { icon: <Megaphone />, title: "Paid Ads", desc: "High-ROI traffic generation." },
          { icon: <Users2 />, title: "Social Management", desc: "Brand building & engagement." }
        ].map((service, i) => (
          <div key={i} className="glass p-8 rounded-[2.5rem] border-white/5 text-left hover:scale-105 transition-all duration-500">
            <div className="text-blue-500 mb-6">{service.icon}</div>
            <h3 className="text-xl font-black uppercase mb-3">{service.title}</h3>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Added Partners component fix for line 227
const Partners = () => (
  <section className="py-24 border-y border-white/5 overflow-hidden">
    <div className="container mx-auto px-6">
      <p className="text-center text-gray-500 font-black uppercase tracking-[0.4em] text-[10px] mb-12">Trusted By Forward-Thinking Brands</p>
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale">
        <div className="text-2xl font-black tracking-tighter">TECHCORP</div>
        <div className="text-2xl font-black tracking-tighter">VITALITY</div>
        <div className="text-2xl font-black tracking-tighter">SOLUTIONS</div>
        <div className="text-2xl font-black tracking-tighter">CREATIVE CO</div>
        <div className="text-2xl font-black tracking-tighter">GLOBAL INC</div>
      </div>
    </div>
  </section>
);

// Added IndustriesAndWhy component fix for lines 677, 944, 1120
const IndustriesAndWhy = () => (
  <div className="space-y-32">
    <section>
      <div className="text-center mb-16">
        <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4">Industries We <span className="text-blue-500">Elevate</span></h3>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Specialized solutions for niche markets</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {["Real Estate", "Healthcare", "E-commerce", "Legal", "Technology", "Local Services"].map((industry, i) => (
          <div key={i} className="glass py-8 rounded-2xl border-white/5 text-center group hover:bg-blue-600 transition-all duration-300">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 group-hover:text-white">{industry}</span>
          </div>
        ))}
      </div>
    </section>

    <section className="grid lg:grid-cols-2 gap-20 items-center">
      <div className="space-y-8">
        <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">Why Marketing <br/><span className="text-blue-500">Inventors?</span></h3>
        <p className="text-gray-400 text-lg leading-relaxed">Most agencies sell "visibility." We sell <span className="text-white italic">efficiency and growth.</span> Our hybrid approach combines veteran marketing strategy with cutting-edge AI engineering to create assets that actually work while you sleep.</p>
        <div className="space-y-4">
          {[
            "In-house AI Engineering Team",
            "Performance-Based Accountability",
            "Custom-Built Conversion Funnels",
            "24/7 Intelligent Lead Nurturing"
          ].map((item, i) => (
            <div key={i} className="flex gap-4 items-center">
              <CheckCircle2 size={18} className="text-blue-500" />
              <span className="text-xs font-black uppercase tracking-widest text-gray-300">{item}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="glass p-12 rounded-[4rem] border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5"><Zap size={200} className="text-blue-500" /></div>
        <div className="text-6xl font-black text-blue-500 mb-4">98%</div>
        <p className="text-xl font-bold uppercase tracking-tight text-white mb-2">Client Retention Rate</p>
        <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Our systems don't just launch; they evolve.</p>
      </div>
    </section>
  </div>
);

const HomePage = () => (
  <>
    <section className="relative pt-40 pb-24 lg:pt-56 lg:pb-40 overflow-hidden">
      <div className="ai-glow top-20 -left-40 opacity-40"></div>
      <div className="ai-glow bottom-0 -right-40 opacity-30 bg-purple-500/10"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 glass mb-8 animate-in fade-in slide-in-from-bottom duration-700">
          <Zap size={14} className="text-blue-400" />
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">Marketing Inventors: A Digital Solutions Agency</span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black max-w-6xl mx-auto leading-[0.9] tracking-tighter mb-8 animate-in fade-in slide-in-from-bottom delay-150 duration-1000">
          Transform Your Business with <span className="gradient-text">AI-Powered Solutions</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-14 leading-relaxed animate-in fade-in slide-in-from-bottom delay-300 duration-1000">Join successful businesses who chose Marketing Inventors to transform their digital presence and drive real-world results.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 animate-in fade-in slide-in-from-bottom delay-500 duration-1000">
          <button className="bg-white text-black px-10 py-5 rounded-full font-black flex items-center gap-3 hover:scale-105 hover:bg-blue-500 transition-all shadow-2xl uppercase">BOOK FREE CONSULTATION <ArrowRight size={20}/></button>
          <button className="glass px-10 py-5 rounded-full font-black flex items-center gap-3 hover:bg-white/10 transition-all uppercase">WATCH DEMO <Play size={18} fill="currentColor" /></button>
        </div>
      </div>
    </section>
    <CorePillars />
    <ServicesGrid />
    <Partners />
    <FAQSection />
    <ContactCTA />
  </>
);

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 6,
    minutes: 57,
    seconds: 16
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const format = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="bg-blue-600/20 backdrop-blur-xl border border-blue-500/30 rounded-[2rem] py-8 px-10 flex items-center justify-center gap-4 md:gap-8 max-w-xl mx-auto shadow-2xl shadow-blue-500/10">
      {[
        { label: 'D', value: format(timeLeft.days) },
        { label: 'H', value: format(timeLeft.hours) },
        { label: 'M', value: format(timeLeft.minutes) },
        { label: 'S', value: format(timeLeft.seconds) }
      ].map((item, idx) => (
        <React.Fragment key={idx}>
          <div className="flex flex-col items-center">
            <div className="flex items-baseline gap-1">
              <span className="text-4xl md:text-7xl font-black tracking-tighter text-white">{item.value}</span>
              <span className="text-xl md:text-3xl font-black text-white/40">{item.label}</span>
            </div>
          </div>
          {idx < 3 && <span className="text-3xl md:text-5xl font-black text-white/20 mt-1">:</span>}
        </React.Fragment>
      ))}
    </div>
  );
};

const WebinarPage = () => {
  return (
    <div className="animate-in fade-in duration-1000 pt-32 pb-40">
      <section className="container mx-auto px-6 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-20 text-white">Live Webinar Registration</h1>
        
        {/* Main Webinar Hero Card */}
        <div className="max-w-4xl mx-auto relative group mb-12">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[4rem] blur opacity-25 group-hover:opacity-40 transition-opacity"></div>
          <div className="relative glass rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl">
            <div className="bg-[#05040f] p-10 md:p-20 flex flex-col items-center">
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] mb-12 text-white">
                HOW TO LEVERAGE <br/> <span className="text-white">AI AGENTS</span>
              </h2>
              
              <div className="flex flex-col items-center gap-4 mb-12">
                <span className="text-gray-500 font-bold uppercase tracking-[0.4em] text-[10px]">HOSTED BY:</span>
                <div className="flex items-center gap-3">
                   <div className="w-16 h-16 flex items-center justify-center relative overflow-hidden">
                      <img src={LOGO_URL} alt="Marketing Inventors Logo" className="w-full h-full object-contain brightness-0 invert" />
                   </div>
                </div>
              </div>

              <p className="text-lg md:text-xl font-bold text-gray-400 uppercase tracking-[0.2em] mb-16 max-w-xl mx-auto leading-relaxed">
                AI Doesn't Replace People — It Amplifies Them
              </p>

              <div className="bg-[#0e0c25] border border-blue-600/30 px-10 py-8 rounded-[2.5rem] mb-16 w-full shadow-inner">
                <div className="text-blue-500 font-black text-2xl md:text-3xl uppercase tracking-tighter mb-2">LIVE THURSDAYS | 6:30 PM PST</div>
                <div className="text-gray-500 text-xs font-bold uppercase tracking-widest">Let us show you how to 10x your business with AI Tools</div>
              </div>

              {/* Host Images Area */}
              <div className="grid grid-cols-2 gap-8 md:gap-16 mb-16 w-full">
                <div className="flex flex-col items-center">
                  <div className="aspect-[4/5] w-full max-w-[240px] rounded-[3rem] overflow-hidden border border-white/10 mb-6 bg-zinc-900 group/host">
                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale opacity-60 group-hover/host:grayscale-0 group-hover/host:opacity-100 transition-all duration-700" alt="C.E.O Thomas Alpers" />
                  </div>
                  <span className="font-black uppercase tracking-widest text-[11px] text-gray-300">C.E.O Thomas Alpers</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="aspect-[4/5] w-full max-w-[240px] rounded-[3rem] overflow-hidden border border-white/10 mb-6 bg-zinc-900 group/host">
                    <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale opacity-60 group-hover/host:grayscale-0 group-hover/host:opacity-100 transition-all duration-700" alt="C.T.O Michael Le" />
                  </div>
                  <span className="font-black uppercase tracking-widest text-[11px] text-gray-300">C.T.O Michael Le</span>
                </div>
              </div>

              {/* Value Props */}
              <div className="bg-white/5 backdrop-blur-md p-10 rounded-[3rem] border border-white/5 w-full mb-12">
                <div className="grid md:grid-cols-3 gap-10">
                  {[
                    { t: "AI Agents that act like your sales team", i: <CheckCircle2 size={20} className="text-blue-500" /> },
                    { t: "Learn how AI tools will 5x your team", i: <CheckCircle2 size={20} className="text-blue-500" /> },
                    { t: "Learn how to implement quickly", i: <CheckCircle2 size={20} className="text-blue-500" /> }
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-4 group">
                      <div className="w-12 h-12 rounded-full bg-blue-600/10 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-600/20 transition-all duration-300">
                        {item.i}
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-widest leading-relaxed text-gray-400 group-hover:text-white transition-colors">{item.t}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-lg font-black text-gray-500 mb-16 uppercase tracking-tight">
                Let AI do the heavy lifting — <span className="text-white italic">while you focus on growing your business.</span>
              </p>

              <div className="flex flex-col md:flex-row gap-10 md:gap-20 items-center">
                <div className="flex items-center gap-3 text-gray-500 font-bold uppercase tracking-widest text-[10px] group cursor-pointer hover:text-white transition-colors">
                  <Globe size={18} className="text-blue-500" /> Marketinginventors.com/live-webinar
                </div>
                <div className="flex items-center gap-3 text-gray-500 font-bold uppercase tracking-widest text-[10px] group cursor-pointer hover:text-white transition-colors">
                  <Phone size={18} className="text-blue-500" /> +1 (669) 336-4593
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-[10px] font-black italic text-gray-600 uppercase tracking-widest mb-32 max-w-3xl mx-auto">
          This will be a live webinar hosted by C.E.O Thomas Alpers and C.T.O Michael Le at Marketing Inventors.
        </p>

        {/* Registration Form Section */}
        <div className="max-w-3xl mx-auto glass rounded-[4rem] p-12 md:p-20 border-white/5 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black border-2 border-white/20 px-16 py-6 rounded-[2rem] shadow-2xl">
            <span className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white">December</span>
          </div>

          <h3 className="text-7xl md:text-9xl font-black uppercase tracking-tighter mb-4 mt-16 text-white leading-none">4th</h3>
          <p className="text-xl md:text-2xl font-black text-blue-500 uppercase tracking-widest mb-16">Time: 6:30pm PST</p>

          <div className="mb-20">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-500 mb-10">Next session in:</p>
            <CountdownTimer />
          </div>

          <form className="text-left space-y-10 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Full Name</label>
              <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-8 text-lg font-bold text-white focus:bg-white/10 focus:border-blue-500 transition-all outline-none" />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Phone *</label>
              <input type="tel" placeholder="Phone" className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-8 text-lg font-bold text-white focus:bg-white/10 focus:border-blue-500 transition-all outline-none" />
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Email *</label>
              <input type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-8 text-lg font-bold text-white focus:bg-white/10 focus:border-blue-500 transition-all outline-none" />
            </div>

            <div className="space-y-8 pt-8">
              <div className="flex gap-6 items-start">
                <div className="relative shrink-0 mt-1">
                   <input type="checkbox" className="w-6 h-6 rounded border-white/10 bg-white/5 appearance-none checked:bg-blue-600 transition-colors cursor-pointer" />
                </div>
                <p className="text-[9px] md:text-[10px] font-bold text-gray-500 leading-relaxed uppercase tracking-wider">
                  By providing your contact information, you agree to receive text messages and phone calls from Marketing Inventors. Calls may be automated, pre-recorded, or use an AI voice. You agree to receive marketing communications from Marketing Inventors. You can opt out at any time by replying STOP to any text message or contacting us. Message and data rates may apply.
                </p>
              </div>

              <div className="flex gap-6 items-start">
                <div className="relative shrink-0 mt-1">
                   <input type="checkbox" className="w-6 h-6 rounded border-white/10 bg-white/5 appearance-none checked:bg-blue-600 transition-colors cursor-pointer" />
                </div>
                <p className="text-[9px] md:text-[10px] font-bold text-gray-500 leading-relaxed uppercase tracking-wider">
                  By checking this box, I consent to receive marketing and promotional messages, including special offers, discounts, new product updates among others. Message frequency may vary. Message & Data rates may apply. Reply HELP for help or STOP to opt-out.
                </p>
              </div>
            </div>

            <button className="w-full bg-white text-black py-10 rounded-[2.5rem] font-black text-2xl uppercase hover:bg-blue-600 hover:text-white transition-all shadow-2xl mt-12 scale-100 hover:scale-[1.03] active:scale-[0.97]">
              Register Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

const ContactPage = () => {
  return (
    <div className="animate-in fade-in duration-1000 pt-48 pb-40">
      <section className="container mx-auto px-6 text-center">
        <div className="inline-block mb-20">
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-none">Contact Us</h1>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-16">
          <p className="text-xl md:text-2xl font-bold text-gray-300 leading-relaxed max-w-2xl mx-auto">
            We use an AI Agent that can answer your questions or transfer you to the right person.
          </p>
          
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-white">Talk to M.I Guy 24/7</h2>
            <div className="text-3xl md:text-5xl font-black text-white italic">
               Call or Text: <span className="text-blue-500">+1 (669) 336-4593</span>
            </div>
            <p className="text-lg md:text-xl font-black uppercase tracking-[0.2em] text-gray-400">
              Or <br/> 
              <span className="inline-block mt-4">Click on the AI Agent Chat on the right handside</span>
            </p>
          </div>

          <div className="pt-16">
            <button className="bg-white text-black px-16 py-8 rounded-full font-black text-xl hover:bg-blue-600 hover:text-white transition-all shadow-2xl group uppercase border-4 border-white hover:border-blue-600 scale-100 hover:scale-105 active:scale-95">
              BOOK FREE CONSULTATION
              <span className="block text-[10px] tracking-[0.4em] mt-2 opacity-50 uppercase font-black">Strategy Call</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

// Added LocalSEOPage component fix for line 1409
const LocalSEOPage = () => {
  return (
    <div className="animate-in fade-in duration-1000 pt-32 pb-24">
      <section className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto mb-20">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none text-white">Local SEO Management — by Marketing Inventors</h1>
          <div className="mt-12 h-px bg-white/10 w-full mb-12"></div>
          <p className="text-xl md:text-3xl font-bold tracking-tight mb-6 uppercase text-blue-500">Own Your Local Market. Be the #1 Choice.</p>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-4xl font-medium">
            We optimize your local digital footprint to ensure that when customers in your area search for what you offer, your business is the first thing they see on Google Maps and search results.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start mb-32">
          <div className="space-y-16">
            <div className="border-l-4 border-blue-600 pl-8">
              <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tighter uppercase text-white">Our Local Search Strategy</h2>
              <div className="grid gap-8">
                {[
                  { t: "Google Business Optimization", d: "Professional setup, image optimization, and regular updates to dominate the Map Pack." },
                  { t: "Review Management", d: "Systems to generate, monitor, and respond to customer reviews—building massive trust." },
                  { t: "Local Citation Building", d: "Consistent business info across 50+ local directories and industry-specific sites." },
                  { t: "Local Keyword Targeting", d: "Ranking for the specific 'near me' phrases your customers are actually typing." }
                ].map((item, i) => (
                  <div key={i} className="group">
                    <h4 className="text-lg font-black uppercase tracking-tight text-white group-hover:text-blue-500 transition-colors">{item.t}</h4>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-500">— {item.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sticky top-32">
            <div className="relative group">
              <div className="absolute -inset-10 bg-blue-600/10 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-1000"></div>
              <div className="relative rounded-[3rem] overflow-hidden border border-white/10 glass shadow-2xl aspect-square flex flex-col p-12 justify-center items-center">
                <MapPin size={100} className="text-blue-500 mb-8 animate-bounce" />
                <h2 className="text-5xl font-black tracking-tighter uppercase text-center leading-none text-white">Dominate <br/>Local Search</h2>
                <p className="mt-8 text-gray-500 font-black uppercase tracking-[0.2em] text-xs">Silicon Valley's SEO Authority</p>
              </div>
            </div>
          </div>
        </div>

        <IndustriesAndWhy />

        <div className="text-center mt-20">
          <button className="bg-white text-black px-16 py-8 rounded-full font-black text-xl hover:bg-blue-600 hover:text-white transition-all shadow-2xl group uppercase border-4 border-white hover:border-blue-600 scale-100 hover:scale-105 active:scale-95">
            RANK MY BUSINESS HIGHER
            <span className="block text-[10px] tracking-[0.4em] mt-2 opacity-50 uppercase font-black">Free Audit</span>
          </button>
        </div>
      </section>
    </div>
  );
};

const StudioRentalPage = () => {
  return (
    <div className="animate-in fade-in duration-1000 pt-32 pb-24">
      <section className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto mb-20">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">San Jose Studio Rental — by Marketing Inventors</h1>
          <div className="mt-12 h-px bg-white/10 w-full mb-12"></div>
          <p className="text-xl md:text-3xl font-bold tracking-tight mb-6 uppercase text-blue-500">Your Creative Space. Fully Equipped. Ready to Roll.</p>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-4xl font-medium">
            Our San Jose studio offers a versatile space for creators, businesses, and brands. Whether you're shooting a video podcast, taking professional photos, or recording marketing content — we've built the perfect environment to bring your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start mb-32">
          <div className="space-y-16">
            <h2 className="text-4xl font-black uppercase tracking-tighter underline underline-offset-8 decoration-blue-600 mb-12">Studio Features</h2>
            
            <div className="space-y-12">
              {/* Photography Studio */}
              <div className="group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shrink-0"><Camera size={24}/></div>
                  <h3 className="text-2xl font-black uppercase tracking-tight">Photography Studio</h3>
                </div>
                <p className="text-gray-400 leading-relaxed mb-6">Capture stunning portraits, product shots, or brand campaigns in our modern San Jose studio.</p>
                <ul className="space-y-3 mb-6">
                  {["Adjustable backdrop systems (white, black, and chroma green)", "Professional softbox lighting + LED panels", "Optional on-site photographer or assistant", "Power outlets and gear stations throughout"].map((item, i) => (
                    <li key={i} className="flex gap-3 text-xs font-black uppercase tracking-widest text-gray-500 group-hover:text-gray-300 transition-colors">
                      <div className="w-1 h-1 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">
                  <span className="text-white mr-2">Perfect for:</span> Portraits, lifestyle shoots, brand photos, fashion, product photography.
                </p>
              </div>

              {/* Video Podcast Studio */}
              <div className="group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center shrink-0"><Mic size={24}/></div>
                  <h3 className="text-2xl font-black uppercase tracking-tight">Video Podcast Studio</h3>
                </div>
                <p className="text-gray-400 leading-relaxed mb-6">Record high-quality content with pro-grade lighting and multi-camera setups — perfect for podcasts, interviews, or social content.</p>
                <ul className="space-y-3 mb-6">
                  {["Dual or four-mic podcast table setup", "4K cameras and wireless lav mics", "LED backdrop lighting with brand-color customization", "Audio interface + sound-treated walls", "Live-streaming or remote guest options"].map((item, i) => (
                    <li key={i} className="flex gap-3 text-xs font-black uppercase tracking-widest text-gray-500 group-hover:text-gray-300 transition-colors">
                      <div className="w-1 h-1 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-400">
                  <span className="text-white mr-2">Perfect for:</span> Video podcasts, brand interviews, and social series.
                </p>
              </div>

              {/* Editing & Production Area */}
              <div className="group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center shrink-0"><Monitor size={24}/></div>
                  <h3 className="text-2xl font-black uppercase tracking-tight">Editing & Production Area</h3>
                </div>
                <p className="text-gray-400 leading-relaxed mb-6">Stay in control of your content — review, edit, and export in-house.</p>
                <ul className="space-y-3">
                  {["Fast Wi-Fi and high-speed transfers", "Dual-monitor editing desk", "Sound-isolated environment", "Green room and lounge for clients"].map((item, i) => (
                    <li key={i} className="flex gap-3 text-xs font-black uppercase tracking-widest text-gray-500 group-hover:text-gray-300 transition-colors">
                      <div className="w-1 h-1 rounded-full bg-white mt-2 shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="sticky top-32 lg:pl-10">
             <div className="relative group">
                <div className="absolute -inset-10 bg-blue-600/10 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-1000"></div>
                <div className="relative rounded-[3rem] overflow-hidden border border-white/10 glass shadow-2xl aspect-[4/5] flex items-center justify-center">
                   <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center grayscale opacity-40 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"></div>
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                   
                   <div className="relative z-10 p-12 text-center">
                      <div className="w-24 h-24 bg-blue-600/20 rounded-full flex items-center justify-center mb-8 mx-auto border border-blue-500/30 animate-pulse">
                         <Waves size={40} className="text-blue-500" />
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none mb-6">Production<br/>Ready</h2>
                      <div className="flex gap-4 justify-center">
                        <div className="w-10 h-10 glass rounded-lg flex items-center justify-center"><Camera size={20}/></div>
                        <div className="w-10 h-10 glass rounded-lg flex items-center justify-center"><Mic size={20}/></div>
                        <div className="w-10 h-10 glass rounded-lg flex items-center justify-center"><Clapperboard size={20}/></div>
                      </div>
                   </div>
                   
                   <div className="absolute bottom-8 right-8">
                      <div className="w-12 h-12 flex items-center justify-center relative overflow-hidden">
                        <img src={LOGO_URL} alt="Marketing Inventors Logo" className="w-full h-full object-contain brightness-0 invert" />
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Rental Packages */}
        <div className="mb-32">
           <div className="text-center max-w-4xl mx-auto mb-16">
              <h3 className="text-4xl font-black mb-4 uppercase tracking-tighter">Rental Packages</h3>
              <p className="text-gray-500 font-bold uppercase tracking-widest">Flexible options for every project size.</p>
           </div>
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t: "Hourly Rental", p: "$100/hr", d: "Ideal for short shoots and content creators.", i: ["Full lighting setup", "Backdrop choice"] },
                { t: "Half-Day Rental", p: "$350", d: "Up to 4 hours.", i: ["Studio lighting", "Podcast setup", "Tech support"], highlight: true },
                { t: "Full-Day Rental", p: "$700", d: "Up to 8 hours.", i: ["Photo access", "Podcast access", "Editing area"] },
                { t: "Podcast Session", p: "$250/session", d: "2 hours of recording.", i: ["4K Recording", "Audio engineering", "Post-edit"] }
              ].map((pkg, i) => (
                <div key={i} className={`glass p-8 rounded-[3rem] border-white/5 flex flex-col transition-all duration-500 group hover:scale-[1.02] ${pkg.highlight ? 'border-blue-500/50 bg-blue-600/5 shadow-2xl shadow-blue-500/10' : ''}`}>
                   <h4 className="text-xl font-black uppercase mb-2">{pkg.t}</h4>
                   <p className="text-3xl font-black text-blue-500 mb-4">{pkg.p}</p>
                   <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-8">{pkg.d}</p>
                   <ul className="space-y-3 mb-10 flex-1">
                      {pkg.i.map((item, ii) => (
                        <li key={ii} className="flex gap-3 text-[10px] font-bold uppercase tracking-widest text-gray-500 leading-relaxed">
                          <CheckCircle2 size={14} className="text-blue-500 shrink-0" /> {item}
                        </li>
                      ))}
                   </ul>
                   <button className={`w-full py-4 rounded-full font-black uppercase tracking-widest text-[10px] transition-all ${pkg.highlight ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'bg-white text-black hover:bg-blue-600 hover:text-white'}`}>Book Now</button>
                </div>
              ))}
           </div>
           
           <div className="mt-12 glass p-10 rounded-[3rem] border-white/5">
              <h4 className="text-sm font-black uppercase tracking-[0.3em] text-blue-500 mb-8 text-center">Add-Ons:</h4>
              <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
                {[
                  { icon: <Video size={16}/>, t: "Videographer" },
                  { icon: <Mic2 size={16}/>, t: "Audio Engineer" },
                  { icon: <Zap size={16}/>, t: "Lighting Tech" },
                  { icon: <Scissors size={16}/>, t: "On-site Editor" },
                  { icon: <Coffee size={16}/>, t: "Studio Coffee Bar Access" },
                  { icon: <Package size={16}/>, t: "Equipment Rentals" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <div className="text-gray-600 group-hover:text-blue-500 transition-colors">{item.icon}</div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors">{item.t}</span>
                  </div>
                ))}
              </div>
           </div>
        </div>

        {/* Location & Why Creators Love */}
        <div className="grid lg:grid-cols-2 gap-12 mb-32">
           <div className="glass p-12 rounded-[3rem] border-white/5 relative overflow-hidden group">
              <div className="absolute -top-12 -right-12 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                <MapPin size={240} className="text-blue-500" />
              </div>
              <h3 className="text-3xl font-black mb-8 uppercase tracking-tighter text-blue-500">Location</h3>
              <p className="text-xl font-black uppercase tracking-tighter mb-4 text-white">Downtown San Jose, California — Heart of Silicon Valley</p>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs leading-relaxed mb-8">Conveniently located near major freeways and business hubs. Free parking, secure access, and nearby food options.</p>
              <button className="flex items-center gap-3 text-blue-500 font-black uppercase text-[10px] tracking-widest hover:gap-5 transition-all">Get Directions <ArrowRight size={14}/></button>
           </div>
           
           <div className="glass p-12 rounded-[3rem] border-white/5 shadow-xl">
              <h3 className="text-3xl font-black mb-10 uppercase tracking-tighter text-blue-500">Why Creators Love Our Studio</h3>
              <ul className="space-y-6">
                 {[
                   "Fully equipped, plug-and-play setup",
                   "Blue/purple gradient brand lighting (customizable)",
                   "Easy parking & access in central San Jose",
                   "Affordable hourly + full-day pricing",
                   "Perfect for creators, agencies, and small businesses"
                 ].map((item, i) => (
                   <li key={i} className="flex gap-4 items-center group">
                      <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"><CheckCircle2 size={14}/></div>
                      <span className="font-black text-gray-400 group-hover:text-white transition-colors uppercase text-xs tracking-widest">{item}</span>
                   </li>
                 ))}
              </ul>
           </div>
        </div>

        {/* Ideal For & Help Producing */}
        <div className="grid lg:grid-cols-2 gap-12 mb-32">
           <div className="glass p-12 rounded-[3rem] border-white/5 shadow-xl">
              <h3 className="text-3xl font-black mb-10 uppercase tracking-tighter text-blue-500">Ideal For</h3>
              <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                {[
                  "Product photoshoots",
                  "Headshots & team branding",
                  "YouTube or TikTok content",
                  "Video podcast recording",
                  "Commercial and ad production",
                  "Social media campaigns"
                ].map((item, i) => (
                  <div key={i} className="flex gap-3 items-center group">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                    <span className="font-black text-gray-400 group-hover:text-white transition-colors uppercase text-[10px] tracking-widest">{item}</span>
                  </div>
                ))}
              </div>
           </div>
           
           <div className="glass p-12 rounded-[3rem] border-blue-500/20 shadow-xl relative group">
              <h3 className="text-3xl font-black mb-8 uppercase tracking-tighter text-white">Need Help Producing Your Content?</h3>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs leading-loose mb-8">
                Marketing Inventors offers <span className="text-blue-500">end-to-end creative support</span> — from filming and editing to ad placement and funnel integration. Ask about our <span className="text-white italic underline underline-offset-4">Content + Ads Bundle</span> for creators who want to grow their brand while they shoot.
              </p>
              <button className="bg-white text-black px-8 py-4 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-blue-600 hover:text-white transition-all scale-100 hover:scale-105 active:scale-95">Inquire About Bundles</button>
           </div>
        </div>

        <IndustriesAndWhy />

        <div className="text-center mt-20">
          <button className="bg-white text-black px-16 py-8 rounded-full font-black text-xl hover:bg-blue-600 hover:text-white transition-all shadow-2xl group uppercase border-4 border-white hover:border-blue-600 scale-100 hover:scale-105 active:scale-95">
            READY TO LOOK PRO AND DRIVE REAL RESULTS?
            <span className="block text-[10px] tracking-[0.4em] mt-2 opacity-50 uppercase font-black">Strategy Call</span>
          </button>
        </div>
      </section>
    </div>
  );
};

const SocialMediaPage = () => {
  const platforms = [
    "Instagram", "Facebook", "TikTok", "YouTube/Shorts", "LinkedIn", "Pinterest", "Google Business Profile"
  ];

  const contentTypes = [
    { t: "Reels/TikToks", d: "(UGC-style, face-to-camera, product)" },
    { t: "Carousel posts & graphics", d: "(offers, education, before/after)" },
    { t: "Story sequences & highlights", d: "" },
    { t: "YouTube Shorts & long-form edits", d: "" },
    { t: "Thumbnails, captions, and on-brand templates", d: "" }
  ];

  const processSteps = [
    { n: "1", t: "Discovery & Brand Kit", d: "voice, visuals, offers, goals" },
    { n: "2", t: "30-Day Content Map", d: "topics, hooks, shooting notes" },
    { n: "3", t: "Create & Edit", d: "we batch produce assets (photo/video/graphics)" },
    { n: "4", t: "Approve & Schedule", d: "you preview in a shared calendar" },
    { n: "5", t: "Publish & Engage", d: "comments, DMs, lead capture to CRM" },
    { n: "6", t: "Optimize & Scale", d: "test hooks, formats, posting times" }
  ];

  const packages = [
    {
      t: "Starter (Consistency Boost)",
      items: [
        "12 posts/month (mix of reels/carousels/stories)",
        "Caption writing + hashtag sets",
        "Scheduling + basic community management",
        "Monthly performance summary"
      ]
    },
    {
      t: "Growth (Most Popular)",
      items: [
        "20-24 posts/month + 8-12 reels",
        "On-brand graphics/templates",
        "Comment/DM triage with lead routing to CRM",
        "A/B testing on hooks/thumbnails",
        "Full monthly report + strategy call"
      ],
      highlight: true
    },
    {
      t: "Impact (Aggressive Scale)",
      items: [
        "30+ posts/month + 16+ reels/shorts",
        "On-site/remote shoot day included",
        "Influencer/UGC collabs & paid boosts coordination",
        "Weekly optimization report + creative board",
        "Funnel add-ons (lead magnets, opt-ins, DM automations)"
      ]
    }
  ];

  return (
    <div className="animate-in fade-in duration-1000 pt-32 pb-24">
      <section className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto mb-20">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none text-white">Social Media Management — by Marketing Inventors</h1>
          <div className="mt-12 h-px bg-white/10 w-full mb-12"></div>
          <p className="text-xl md:text-3xl font-bold tracking-tight mb-6 uppercase text-blue-500">Be everywhere. Look amazing. Convert more.</p>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-4xl font-medium">
            We plan, create, and manage scroll-stopping content across your brand's channels—so you stay consistent, on-brand, and profitable without the headache.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start mb-32">
          <div className="space-y-16">
            <div className="border-l-4 border-blue-600 pl-8">
              <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tighter uppercase text-white">What You Get (End-to-End)</h2>
              <ul className="space-y-6">
                 {[
                   { t: "Content Strategy & Calendar", d: "monthly themes, hooks, CTAs" },
                   { t: "Creative Production", d: "short-form video, carousels, reels, story sets" },
                   { t: "Daily Publishing", d: "optimal times, platform formatting" },
                   { t: "Community Management", d: "comments, DMs, lead routing to CRM" },
                   { t: "Growth & Hashtag Strategy", d: "trends, partnerships, collabs" },
                   { t: "Performance Reporting", d: "reach, saves, shares, leads, revenue" }
                 ].map((item, i) => (
                   <li key={i} className="group">
                      <h4 className="text-lg font-black uppercase tracking-tight text-white group-hover:text-blue-500 transition-colors">{item.t}</h4>
                      <p className="text-xs font-bold uppercase tracking-widest text-gray-500">— {item.d}</p>
                   </li>
                 ))}
              </ul>
            </div>

            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase underline underline-offset-8 decoration-blue-600 text-white">Platforms We Manage</h2>
              <div className="flex flex-wrap gap-3">
                 {platforms.map((p, i) => (
                   <span key={i} className="px-6 py-3 glass rounded-full text-[10px] font-black uppercase tracking-widest border-white/10 hover:border-blue-500 transition-all text-white">{p}</span>
                 ))}
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase underline underline-offset-8 decoration-blue-600 text-white">Content We Create</h2>
              <ul className="space-y-4">
                 {contentTypes.map((item, i) => (
                   <li key={i} className="flex gap-4 items-start group">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0"></div>
                      <div>
                        <span className="font-black text-white uppercase text-sm tracking-widest group-hover:text-blue-400 transition-colors">{item.t}</span>
                        {item.d && <span className="block text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">{item.d}</span>}
                      </div>
                   </li>
                 ))}
              </ul>
            </div>
          </div>

          <div className="sticky top-32">
             <div className="relative group">
                <div className="absolute -inset-10 bg-purple-600/10 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-1000"></div>
                <div className="relative rounded-[3rem] overflow-hidden border border-white/10 glass shadow-2xl aspect-square flex flex-col p-12 justify-center items-center">
                   <div className="grid grid-cols-2 gap-4 w-full h-full p-4 opacity-40">
                      <div className="glass rounded-2xl animate-pulse"></div>
                      <div className="glass rounded-2xl"></div>
                      <div className="glass rounded-2xl"></div>
                      <div className="glass rounded-2xl animate-pulse"></div>
                   </div>
                   
                   <div className="absolute inset-0 flex flex-col items-center justify-center p-12">
                      <div className="w-40 h-40 bg-purple-600/20 rounded-full flex items-center justify-center mb-8 border border-purple-500/30">
                         <Share2 size={60} className="text-purple-500" />
                      </div>
                      <h2 className="text-5xl font-black tracking-tighter uppercase text-center leading-none text-white">Omni-Channel<br/>Presence</h2>
                      <div className="mt-8 flex gap-4">
                        <Facebook className="text-blue-500" />
                        <Instagram className="text-pink-500" />
                        <Youtube className="text-red-500" />
                        <Linkedin className="text-blue-700" />
                      </div>
                   </div>
                   
                   <div className="absolute bottom-8 right-8">
                      <div className="w-12 h-12 flex items-center justify-center relative overflow-hidden">
                        <img src={LOGO_URL} alt="Marketing Inventors Logo" className="w-full h-full object-contain brightness-0 invert" />
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Process Section */}
        <div className="mb-32">
           <div className="glass p-12 rounded-[3rem] border-white/5 shadow-2xl">
              <h3 className="text-4xl font-black mb-16 uppercase tracking-tighter text-center text-white">Our Process (Simple + Fast)</h3>
              <div className="grid md:grid-cols-3 gap-y-12 gap-x-8">
                 {processSteps.map((step, i) => (
                   <div key={i} className="group">
                      <div className="text-6xl font-black text-purple-600/20 mb-6 group-hover:text-purple-600 transition-colors">{step.n}</div>
                      <h4 className="text-xl font-black uppercase tracking-tight mb-4 text-white">{step.t}</h4>
                      <p className="text-sm font-bold uppercase tracking-widest text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">— {step.d}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Packages Section */}
        <div className="mb-32">
           <div className="text-center max-w-4xl mx-auto mb-16">
              <h3 className="text-4xl font-black mb-4 uppercase tracking-tighter text-white">Packages</h3>
              <p className="text-gray-500 font-bold uppercase tracking-widest">Growth models for every stage of your brand.</p>
           </div>
           <div className="grid md:grid-cols-3 gap-8">
              {packages.map((p, i) => (
                <div key={i} className={`glass p-10 rounded-[3rem] border-white/5 flex flex-col transition-all duration-500 group hover:scale-[1.02] ${p.highlight ? 'border-purple-600/50 bg-purple-600/5' : ''}`}>
                   <h4 className="text-2xl font-black uppercase mb-8 text-white">{p.t}</h4>
                   <ul className="space-y-4 mb-12 flex-1">
                      {p.items.map((item, ii) => (
                        <li key={ii} className="flex gap-3 text-[11px] font-bold uppercase tracking-widest text-gray-400 leading-relaxed">
                          <CheckCircle2 size={16} className="text-purple-500 shrink-0" /> {item}
                        </li>
                      ))}
                   </ul>
                   <button className={`w-full py-4 rounded-full font-black uppercase tracking-widest text-xs transition-all ${p.highlight ? 'bg-purple-600 text-white shadow-xl shadow-purple-600/20' : 'bg-white text-black hover:bg-purple-600 hover:text-white'}`}>Select Package</button>
                </div>
              ))}
           </div>
           <div className="mt-12 glass p-8 rounded-2xl border-white/5 text-center">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-500">
                <span className="text-purple-500">Add-Ons:</span> Ad boosting, multi-location rollouts, multilingual captions (ES/VN), giveaway funnels, influencer outreach, blog → social repurposing.
              </p>
           </div>
        </div>

        {/* Lead Flow & CRM */}
        <div className="mb-32 max-w-4xl mx-auto">
           <div className="glass p-12 rounded-[3rem] border-blue-500/20 shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Navigation size={120} />
              </div>
              <h3 className="text-3xl font-black mb-10 uppercase tracking-tighter text-blue-500">Lead Flow & CRM (Your Edge)</h3>
              <ul className="space-y-6">
                 {[
                   { t: "Smart CTAs", d: "in captions & stories" },
                   { t: "DM keyword triggers", d: "→ auto-replies + links" },
                   { t: "Comment capture", d: "→ CRM pipeline" },
                   { t: "UTM tracking", d: "from bio/links to measure real ROI" }
                 ].map((item, i) => (
                   <li key={i} className="flex gap-4 items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                      <p className="font-black text-gray-400 uppercase text-sm tracking-widest">
                        <span className="text-white">{item.t}</span> {item.d}
                      </p>
                   </li>
                 ))}
              </ul>
           </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-32">
           <div className="glass p-12 rounded-[3rem] border-white/5 shadow-xl">
              <h3 className="text-3xl font-black mb-10 uppercase tracking-tighter text-blue-500">Why Marketing Inventors</h3>
              <ul className="space-y-8">
                 {[
                   { t: "Strategy-first creatives", d: "(hooks, angles, offers)" },
                   { t: "Brand consistency", d: "(fonts, colors, lower-thirds)" },
                   { t: "Speed", d: "(content ready weekly; rush options)" },
                   { t: "Performance focus", d: "(saves, shares, leads—not vanity metrics)" }
                 ].map((item, i) => (
                   <li key={i} className="flex gap-4 items-start group">
                      <Sparkles className="text-blue-500 shrink-0 mt-1 group-hover:rotate-12 transition-transform" size={20} />
                      <p className="font-black text-gray-400 group-hover:text-white transition-colors uppercase text-xs tracking-widest leading-relaxed">
                        <span className="text-white">{item.t}</span> {item.d}
                      </p>
                   </li>
                 ))}
              </ul>
           </div>
           
           <div className="glass p-12 rounded-[3rem] border-white/5 shadow-xl">
              <h3 className="text-3xl font-black mb-10 uppercase tracking-tighter text-blue-500">FAQs</h3>
              <div className="space-y-6">
                 {[
                   { q: "Do you create AND post?", a: "Yes—full service from idea to publish." },
                   { q: "Can you work with our team's raw clips?", a: "Absolutely. Send footage; we edit and brand it." },
                   { q: "Do you handle comments/DMs?", a: "We triage and route leads to your CRM (playbooks included)." },
                   { q: "Can you mix organic + paid?", a: "Yes—optional boosts and retargeting with our Paid Ads team." }
                 ].map((faq, i) => (
                   <div key={i} className="group">
                      <h4 className="text-[11px] font-black text-white uppercase tracking-widest mb-2 group-hover:text-blue-400 transition-colors">{faq.q}</h4>
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-relaxed">{faq.a}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        <IndustriesAndWhy />

        <div className="text-center mt-20">
          <button className="bg-white text-black px-16 py-8 rounded-full font-black text-xl hover:bg-purple-600 hover:text-white transition-all shadow-2xl group uppercase border-4 border-white hover:border-purple-600 scale-100 hover:scale-105 active:scale-95">
            READY TO LOOK PRO AND DRIVE REAL RESULTS?
            <span className="block text-[10px] tracking-[0.4em] mt-2 opacity-50 uppercase font-black">Strategy Call</span>
          </button>
        </div>
      </section>
    </div>
  );
};

const PaidAdsPage = () => {
  const platforms = [
    {
      title: "Google Ads",
      desc: "Dominate search results and capture high-intent leads with optimized keyword targeting, smart bidding, and custom conversion tracking.",
      includes: "Search, Display, Performance Max, YouTube."
    },
    {
      title: "Meta Ads (Facebook & Instagram)",
      desc: "We design scroll-stopping creative and audience sequences that build trust, generate leads, and convert prospects into clients.",
      includes: "Funnels, remarketing, A/B tests, AI ad copy."
    },
    {
      title: "TikTok Ads",
      desc: "Go viral with storytelling that fits the culture. Our team builds native-style videos that engage, entertain, and convert Gen Z and Millennial buyers.",
      includes: "Scriptwriting, video editing, trend research."
    },
    {
      title: "LinkedIn Ads",
      desc: "Reach decision-makers with precise targeting by industry, title, and company size. Perfect for B2B, recruiting, and high-ticket services.",
      includes: "Lead gen forms, retargeting, and event promotion."
    },
    {
      title: "YouTube & Programmatic Ads",
      desc: "Drive top-of-funnel awareness through smart targeting and compelling video content.",
      includes: "Skippable, in-feed, and display remarketing campaigns."
    }
  ];

  const processSteps = [
    { n: "1", t: "Audit & Strategy", d: "We analyze your current campaigns, audience, and competitors to identify quick wins and long-term scaling opportunities." },
    { n: "2", t: "Creative & Funnel Build", d: "Our team designs ad creatives, landing pages, and retargeting sequences that convert." },
    { n: "3", t: "Launch & Optimization", d: "We monitor daily, test headlines, visuals, and audiences, and refine based on performance data." },
    { n: "4", t: "Reporting & Growth", d: "Transparent reports showing cost per lead, conversion rate, and ROI — so you know what's working." }
  ];

  return (
    <div className="animate-in fade-in duration-1000 pt-32 pb-24">
      <section className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto mb-20">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none text-white">Paid Ads Management — by Marketing Inventors</h1>
          <div className="mt-12 h-px bg-white/10 w-full mb-12"></div>
          <p className="text-xl md:text-3xl font-bold tracking-tight mb-6 uppercase text-blue-500">Smarter Ads. Stronger ROI. Scalable Growth.</p>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-4xl font-medium">
            We build, launch, and manage paid ad campaigns across Facebook, Instagram, Google, TikTok, LinkedIn, and more — designed to maximize your visibility, leads, and sales while keeping costs low and performance transparent.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start mb-32">
          <div className="space-y-16">
            <div className="border-l-4 border-blue-600 pl-8">
              <h2 className="text-3xl md:text-4xl font-black mb-6 tracking-tighter uppercase text-white">Why Businesses Choose Paid Ads</h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                Your customers are online — we make sure they see you first. Paid advertising is the fastest way to grow brand awareness, generate leads, and increase revenue. But success comes from strategy, not luck.
              </p>
              <p className="text-gray-400 leading-relaxed text-lg mt-6">
                At Marketing Inventors, our certified media buyers combine data, creative storytelling, and automation to build ad systems that deliver measurable ROI.
              </p>
            </div>

            <div className="space-y-12">
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase underline underline-offset-8 decoration-blue-600 text-white">Platforms We Manage</h2>
              <div className="grid gap-10">
                {platforms.map((platform, idx) => (
                  <div key={idx} className="group glass p-8 rounded-[2rem] border-white/5 hover:border-blue-500/20 transition-all">
                    <h3 className="text-2xl font-black mb-4 group-hover:text-blue-500 transition-colors uppercase tracking-tight text-white">{platform.title}</h3>
                    <p className="text-gray-400 leading-relaxed mb-6 font-medium">{platform.desc}</p>
                    <div className="text-[11px] font-black uppercase tracking-widest text-blue-400">
                      <span className="text-white mr-2">Includes:</span> {platform.includes}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sticky top-32">
             <div className="relative group">
                <div className="absolute -inset-10 bg-blue-600/10 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-1000"></div>
                <div className="relative rounded-[3rem] overflow-hidden border border-white/10 glass shadow-2xl aspect-square flex flex-col p-12 justify-center items-center">
                   <div className="absolute top-8 right-8 flex gap-3">
                      <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-blue-400"><Facebook size={20}/></div>
                      <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-blue-400"><Globe size={20}/></div>
                   </div>
                   <div className="absolute bottom-8 left-8 flex gap-3">
                      <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-blue-400"><Linkedin size={20}/></div>
                      <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-blue-400"><span className="font-bold text-xs uppercase">TikTok</span></div>
                   </div>
                   
                   <div className="relative w-full h-full flex flex-col items-center justify-center">
                      <div className="w-48 h-48 bg-blue-600/20 rounded-full flex items-center justify-center mb-8 animate-pulse">
                         <TrendingUp size={80} className="text-blue-500" />
                      </div>
                      <h2 className="text-5xl font-black tracking-tighter uppercase text-center leading-none text-white">High-ROI<br/>Paid Ads</h2>
                   </div>
                   
                   <div className="mt-8 flex justify-center">
                      <div className="w-12 h-12 flex items-center justify-center relative overflow-hidden">
                        <img src={LOGO_URL} alt="Marketing Inventors Logo" className="w-full h-full object-contain brightness-0 invert" />
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Process Section */}
        <div className="mb-32">
           <div className="glass p-12 rounded-[3rem] border-white/5 shadow-2xl">
              <h3 className="text-4xl font-black mb-16 uppercase tracking-tighter text-center text-white">Our Paid Ad Process</h3>
              <div className="grid md:grid-cols-4 gap-8">
                 {processSteps.map((step, i) => (
                   <div key={i} className="group">
                      <div className="text-6xl font-black text-blue-600/20 mb-6 group-hover:text-blue-600 transition-colors">{step.n}</div>
                      <h4 className="text-xl font-black uppercase tracking-tight mb-4 text-white">{step.t}</h4>
                      <p className="text-sm font-bold uppercase tracking-widest text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">— {step.d}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* What You Get & Why Marketing Inventors */}
        <div className="grid lg:grid-cols-2 gap-12 mb-32">
           <div className="glass p-12 rounded-[3rem] border-white/5 shadow-xl">
              <h3 className="text-3xl font-black mb-10 uppercase tracking-tighter text-blue-500">What You Get</h3>
              <ul className="space-y-6">
                 {[
                   "Campaign Setup & Launch",
                   "Ad Copywriting & Creative Design",
                   "Audience Research & Retargeting",
                   "Daily Optimization & Budget Management",
                   "Conversion Tracking & CRM Integration",
                   "Monthly Performance Reporting",
                   "Optional A/B Split Testing + AI Optimization"
                 ].map((item, i) => (
                   <li key={i} className="flex gap-4 items-center group">
                      <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"><CheckCircle2 size={14}/></div>
                      <span className="font-black text-gray-400 group-hover:text-white transition-colors uppercase text-xs tracking-widest">{item}</span>
                   </li>
                 ))}
              </ul>
           </div>
           
           <div className="glass p-12 rounded-[3rem] border-white/5 shadow-xl">
              <h3 className="text-3xl font-black mb-10 uppercase tracking-tighter text-blue-500">Why Marketing Inventors</h3>
              <ul className="space-y-8">
                 {[
                   "Certified Media Buyers & Funnel Strategists",
                   "Omni-Channel Ad Management (Meta, Google, TikTok, LinkedIn)",
                   "ROI-Focused Campaign Architecture",
                   "Real-Time CRM Tracking",
                   "Transparent Monthly Reporting"
                 ].map((item, i) => (
                   <li key={i} className="flex gap-4 items-start group">
                      <Sparkles className="text-blue-500 shrink-0 mt-1 group-hover:rotate-12 transition-transform" size={20} />
                      <p className="font-black text-gray-400 group-hover:text-white transition-colors uppercase text-xs tracking-widest leading-relaxed">{item}</p>
                   </li>
                 ))}
              </ul>
           </div>
        </div>

        <IndustriesAndWhy />

        <div className="text-center mt-20">
          <button className="bg-white text-black px-16 py-8 rounded-full font-black text-xl hover:bg-blue-600 hover:text-white transition-all shadow-2xl group uppercase border-4 border-white hover:border-blue-600 scale-100 hover:scale-105 active:scale-95">
            GET MY ADS OPTIMIZED
            <span className="block text-[10px] tracking-[0.4em] mt-2 opacity-50 uppercase font-black">Strategy Call</span>
          </button>
        </div>
      </section>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div className="animate-in fade-in duration-1000 pt-32 pb-24">
      <section className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto mb-20 text-center lg:text-left">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none text-white">About Us</h1>
        </div>
        <div className="grid lg:grid-cols-2 gap-20">
          <div className="border-l-4 border-blue-500 pl-8 space-y-8">
            <h2 className="text-3xl font-bold uppercase tracking-[0.3em] text-blue-500">Who We Are</h2>
            <div className="text-xl text-gray-300 space-y-6">
              <p>At <span className="text-white font-bold">Marketing Inventors</span>, we build smart systems that help businesses grow without the grind.</p>
              <p>We're a team of creative strategists and AI engineers who believe marketing should be simple, automated, and built to scale.</p>
            </div>
          </div>
          <div className="glass p-12 rounded-[3rem]">
            <h2 className="text-3xl font-bold uppercase tracking-[0.3em] mb-6 text-white">Our Mission</h2>
            <p className="text-xl text-gray-400 leading-relaxed">To design intelligent marketing systems that save you <span className="text-white font-black italic">time, effort, and money</span> — so your business can focus on what matters most: <span className="text-blue-500 font-black">Growth.</span></p>
          </div>
        </div>
      </section>
    </div>
  );
};

const TeamPage = () => {
  const team = [
    { name: "Thomas Alpers", title: "Chief Executive Officer", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" },
    { name: "Lucas Ramirez", title: "Chief Of Operations", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800" },
    { name: "Michael Le", title: "Chief Technology Officer", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800" }
  ];
  return (
    <div className="animate-in fade-in duration-1000 pt-32 pb-24">
      <section className="container mx-auto px-6 text-center">
        <div className="max-w-6xl mx-auto mb-20 text-left">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none text-white">Meet the Team</h1>
        </div>
        <div className="grid md:grid-cols-3 gap-12 mt-20">
          {team.map((m, i) => (
            <div key={i} className="group text-left">
              <div className="aspect-square rounded-3xl overflow-hidden glass mb-8"><img src={m.image} className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0 duration-700" alt={m.name} /></div>
              <h3 className="text-2xl font-black uppercase mb-2 text-white">{m.name}</h3>
              <p className="text-blue-500 font-bold text-[10px] uppercase tracking-[0.3em]">{m.title}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const AffiliatePage = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <div className="animate-in fade-in duration-1000 pt-32 pb-24">
      <section className="container mx-auto px-6 mb-20">
        <div className="relative rounded-[3rem] overflow-hidden aspect-[21/9] border border-white/10 glass shadow-2xl">
          <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover opacity-20" alt="Affiliate Banner" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-b from-transparent to-black/60">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-4 tracking-tighter uppercase leading-tight text-white">MARKETING INVENTORS <br/>AFFILIATE PROGRAM</h1>
            <p className="text-blue-400 font-bold tracking-[0.3em] uppercase text-sm md:text-lg">Start earning today with zero investment required</p>
            <button className="mt-10 bg-white text-black px-10 py-5 rounded-full font-black uppercase hover:bg-blue-500 hover:text-white transition-all scale-100 hover:scale-105 active:scale-95">Apply Now</button>
          </div>
        </div>
      </section>
    </div>
  );
};

const SalesPartnerPage = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <div className="animate-in fade-in duration-1000 pt-32 pb-24">
      <section className="container mx-auto px-6 text-center max-w-6xl">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-10 tracking-tighter uppercase leading-[0.8] text-white">Become a <span className="text-blue-600">Sales Partner</span></h1>
        <p className="text-xl md:text-3xl text-gray-400 max-w-4xl mx-auto leading-relaxed mt-12 mb-20 font-bold">Transform Your Network into Recurring Revenue Through Strategic Partnerships.</p>
        <div className="glass p-16 rounded-[4rem] border-white/10 text-left grid lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <h3 className="text-4xl font-black uppercase tracking-tighter text-white">Why Partner With Us?</h3>
            <p className="text-gray-400 text-lg leading-relaxed">We provide all the infrastructure, tech, and training. You bring the relationships. It's that simple. High-ticket commissions on recurring AI solutions.</p>
            <ul className="space-y-4">
              {['Industry Leading Commissions', 'Full Technical Support', 'Marketing Assets Provided', 'CRM Dashboard Access'].map((item, i) => (
                <li key={i} className="flex gap-4 items-center">
                  <CheckCircle2 className="text-blue-500" />
                  <span className="font-bold uppercase tracking-widest text-sm text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center">
            <button className="w-full bg-white text-black py-8 rounded-[2rem] font-black text-2xl uppercase hover:bg-blue-600 hover:text-white transition-all shadow-2xl">Start Your Application</button>
          </div>
        </div>
      </section>
    </div>
  );
};

const ServicesPage = () => {
  const serviceCategories = [
    {
      title: "AI & Automation Services",
      icon: <Cpu size={40} className="text-blue-500" />,
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
      items: ["Voice AI Systems", "Chatbot Development", "CRM Workflow Automation", "AI Lead Qualification"]
    },
    {
      title: "Web & Funnel Development",
      icon: <Layout size={40} className="text-blue-500" />,
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=1000",
      items: ["Conversion Funnels", "E-Commerce Builds", "SEO Optimization", "Performance Landing Pages"]
    },
    {
       title: "HighLevel Services",
       icon: <Activity size={40} className="text-blue-500" />,
       image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
       items: ["CRM Setup & Optimization", "Pipeline Engineering", "White-Label Snapshots", "Admin Support"]
    },
    {
      title: "Virtual Assistants",
      icon: <Users size={40} className="text-blue-500" />,
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1000",
      items: ["Admin & Scheduling", "Marketing Support", "Sales & Appointment Setting", "Managed Infrastructure"]
    },
    {
      title: "iMessage for Business",
      icon: <MessageCircle size={40} className="text-blue-500" />,
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=1000",
      items: ["Blue Bubble Messaging", "CRM Integration", "Branded Experience", "Verified Business Details"]
    }
  ];

  return (
    <div className="animate-in fade-in duration-1000 pt-32 pb-24">
      <section className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto mb-20">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none text-white">Our Solutions</h1>
          <p className="text-gray-400 text-lg mt-8 max-w-2xl">Advanced digital systems engineered to scale your business using the power of AI and data-driven marketing.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCategories.map((category, i) => (
            <div key={i} className="glass p-8 rounded-[3rem] flex flex-col group hover:border-blue-500/30 transition-all duration-500 border border-white/5">
              <div className="relative aspect-video rounded-[2rem] overflow-hidden mb-8 border border-white/5">
                <img src={category.image} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-110" alt={category.title} />
              </div>
              <div className="mb-6">{category.icon}</div>
              <h2 className="text-2xl font-black mb-6 uppercase tracking-tight leading-tight text-white">{category.title}</h2>
              <ul className="space-y-4 mb-8 flex-1">
                {category.items.map((item, ii) => (
                  <li key={ii} className="flex gap-4 items-start text-xs text-gray-500 group-hover:text-gray-300 transition-colors uppercase font-black tracking-widest">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1 shrink-0"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 rounded-2xl border border-white/10 font-bold uppercase tracking-widest text-[10px] text-gray-300 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all">Explore Service</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = [
    { q: "What does a Digital Marketing Consultant do?", a: "A digital marketing consultant works with you to identify goals, develop a strategy, and implement data-driven solutions like SEO, paid ads, and automation to grow your business sustainably." },
    { q: "How long does it take to see results?", a: "While paid campaigns can generate leads almost immediately, organic growth like SEO usually takes 3-6 months. We focus on short-term wins while building long-term equity." },
    { q: "What types of businesses do you work with?", a: "We partner with everything from e-commerce brands and tech startups to local service providers in the Bay Area who are ready to scale using modern technology." },
    { q: "How will we measure success?", a: "We provide live dashboards and weekly reports tracking conversions, ROI, and customer acquisition costs. We believe in transparency and data-driven accountability." }
  ];
  return (
    <section className="py-32 bg-black">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter text-white">Frequently Asked Questions</h2>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Everything you need to know about working with us</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-[2rem] border border-white/5 overflow-hidden transition-all duration-300">
              <button className="w-full px-8 py-8 text-left flex items-center justify-between group" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                <span className={`font-bold text-lg transition-colors ${openIndex === i ? 'text-blue-500' : 'text-gray-400 group-hover:text-white'}`}>{faq.q}</span>
                <ChevronDown className={`transition-transform duration-500 ${openIndex === i ? 'rotate-180 text-blue-500' : 'text-gray-600 group-hover:text-white'}`} />
              </button>
              {openIndex === i && <div className="px-8 pb-8 text-gray-400 leading-relaxed animate-in fade-in slide-in-from-top-2 font-medium">{faq.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactCTA = () => (
  <section className="py-24 relative overflow-hidden bg-white text-black text-center border-t border-zinc-100">
    <div className="container mx-auto px-6">
      <h2 className="text-4xl md:text-7xl font-black mb-10 uppercase tracking-tighter leading-none">Ready to Dominate<br/>Your Market?</h2>
      <button className="bg-black text-white px-12 py-6 rounded-full font-black text-lg hover:bg-blue-600 transition-all shadow-2xl uppercase tracking-widest scale-100 hover:scale-105 active:scale-95">GET IN TOUCH WITH US</button>
    </div>
  </section>
);

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => {
  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo(0, 0);
  };
  return (
    <footer className="pt-24 pb-12 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8 cursor-pointer" onClick={() => navigate('home')}>
              <div className="w-12 h-12 flex items-center justify-center relative overflow-hidden">
                <img src={LOGO_URL} alt="Marketing Inventors Logo" className="w-full h-full object-contain brightness-0 invert" />
              </div>
            </div>
            <p className="text-gray-500 max-w-sm mb-10 leading-relaxed font-medium">Building advanced conversion systems and AI-powered digital solutions for ambitious brands worldwide.</p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-blue-600 transition-all hover:scale-110 text-gray-400 hover:text-white"><Facebook size={20} /></a>
              <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-blue-600 transition-all hover:scale-110 text-gray-400 hover:text-white"><Instagram size={20} /></a>
              <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-blue-600 transition-all hover:scale-110 text-gray-400 hover:text-white"><Linkedin size={20} /></a>
              <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-blue-600 transition-all hover:scale-110 text-gray-400 hover:text-white"><Youtube size={20} /></a>
            </div>
          </div>
          <div>
            <h4 className="font-black mb-8 text-[11px] uppercase tracking-[0.4em] text-blue-500">Company</h4>
            <ul className="space-y-4 text-gray-500 text-xs font-bold uppercase tracking-widest">
              <li><button onClick={() => navigate('about')} className="hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => navigate('team')} className="hover:text-white transition-colors">Our Team</button></li>
              <li><button onClick={() => navigate('affiliate')} className="hover:text-white transition-colors">Affiliate Program</button></li>
              <li><button onClick={() => navigate('sales-partner')} className="hover:text-white transition-colors">Partner Program</button></li>
              <li><button className="hover:text-white transition-colors">Login to Your System</button></li>
              <li><button className="hover:text-white transition-colors text-left uppercase">Be part of the Tech Team</button></li>
              <li><button className="hover:text-white transition-colors text-left uppercase">Be part of the Creative Team</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black mb-8 text-[11px] uppercase tracking-[0.4em] text-blue-500">Information</h4>
            <ul className="space-y-4 text-gray-500 text-xs font-bold uppercase tracking-widest">
              <li><button className="hover:text-white transition-colors text-left">MARKETING INVENTOR'S BLOG</button></li>
              <li><button className="hover:text-white transition-colors text-left">AI WORKSHOP – JAN 8TH, 2026</button></li>
              <li><button className="hover:text-white transition-colors text-left">AI AGENT DAILY PRE-RECORDED WEBINAR</button></li>
              <li><button className="hover:text-white transition-colors text-left">M.I AI AGENT SYSTEM</button></li>
              <li><button className="hover:text-white transition-colors text-left">AI AGENT LIVE DEMO WEBINAR</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black mb-8 text-[11px] uppercase tracking-[0.4em] text-blue-500">Legal</h4>
            <ul className="space-y-4 text-gray-500 text-xs font-bold uppercase tracking-widest">
              <li><button className="hover:text-white transition-colors text-left uppercase">Terms of Use</button></li>
              <li><button className="hover:text-white transition-colors text-left uppercase">Privacy Policy</button></li>
              <li><button className="hover:text-white transition-colors text-left uppercase">Disclaimer</button></li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-white/5 text-[10px] text-gray-600 uppercase tracking-[0.3em] flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© Copyright Created By Marketing Inventors All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  
  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage />;
      case 'about': return <AboutPage />;
      case 'team': return <TeamPage />;
      case 'affiliate': return <AffiliatePage setPage={setCurrentPage} />;
      case 'sales-partner': return <SalesPartnerPage setPage={setCurrentPage} />;
      case 'services': return <ServicesPage />;
      case 'local-seo': return <LocalSEOPage />;
      case 'paid-ads': return <PaidAdsPage />;
      case 'social-media': return <SocialMediaPage />;
      case 'studio-rental': return <StudioRentalPage />;
      case 'contact': return <ContactPage />;
      case 'webinar': return <WebinarPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-600 selection:text-white">
      <Header setPage={setCurrentPage} currentPage={currentPage} />
      <div className="relative">
        <div className="scanline"></div>
        {renderPage()}
      </div>
      <Footer setPage={setCurrentPage} />
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all z-40 group">
        <div className="absolute -inset-2 bg-blue-500 rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity"></div>
        <MessageSquare size={24} className="relative z-10" />
      </button>
    </div>
  );
}
