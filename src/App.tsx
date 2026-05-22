import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useSpring } from 'motion/react';
import { collection, addDoc, query, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './lib/firebase';
import { 
  CarFront, 
  Plane, 
  ShieldCheck, 
  Headphones, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight, 
  Fuel, 
  Settings2, 
  MapPin, 
  Mail,
  Instagram,
  Facebook,
  Search,
  Calendar,
  Globe,
  DollarSign,
  Plus,
  Minus,
  Filter,
  ArrowUpDown,
  ChevronDown,
  User,
  Users,
  Briefcase,
  Star,
  Quote,
  Shield,
  ArrowLeft
} from 'lucide-react';
import { CARS, VALUE_PROPS, TRANSLATIONS } from './constants';
import { Language, Currency, Car } from './types';
import AdminDashboard from './components/AdminDashboard';

const WHATSAPP_LINK = "https://wa.me/212661810017";

const EXCHANGE_RATES = {
  DH: 1,
  USD: 0.1,
  EUR: 0.09
};

const FAQAccordionItem: React.FC<{ item: { question: string; answer: string } }> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white border border-zinc-200 rounded-[2rem] overflow-hidden mb-4 transition-all hover:border-brand-accent/40 shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-8 py-6 flex items-center justify-between text-right gap-6 group"
      >
        <span className="text-[1.1rem] sm:text-lg font-bold text-zinc-900 group-hover:text-brand-accent transition-colors">{item.question}</span>
        <div className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-500 shrink-0 ${isOpen ? 'rotate-180 bg-brand-accent text-white shadow-md shadow-brand-accent/20' : 'bg-zinc-50 border border-zinc-200 text-zinc-500 group-hover:bg-zinc-100'}`}>
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          >
            <div className="px-8 pb-8 pt-4 text-zinc-600 font-medium leading-relaxed border-t border-zinc-100 text-sm sm:text-base">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const LoadingScreen: React.FC<{ t: any }> = ({ t }) => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-[1000] bg-[#09090b] flex flex-col items-center justify-center overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 px-6"
      >
        <p className="text-zinc-500 text-[10px] sm:text-xs font-black uppercase tracking-[0.4em] mb-4">{t.hero.subtitleTop}</p>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white italic tracking-tighter leading-none select-none">
          Agder
        </h1>
      </motion.div>

      {/* Animated Car */}
      <div className="relative w-full max-w-2xl h-32 md:h-40 flex items-center justify-center px-10">
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-y-1/2" />
        <motion.div
           animate={{ x: ['-100%', '300%'] }}
           transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
           className="relative z-10 scale-75 md:scale-100"
        >
          {/* Stylized SVG Car based on Image 1 */}
          <svg width="280" height="90" viewBox="0 0 220 70" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Main Body */}
            <path d="M15 50L30 45C32 40 40 15 90 12C140 9 190 18 205 38L215 42L212 55H15L15 50Z" fill="#18181b" stroke="#ff6b00" strokeWidth="2.5" strokeLinejoin="round"/>
            {/* Windows */}
            <path d="M90 16L140 16L175 38H90V16Z" fill="#ff6b00" fillOpacity="0.15" stroke="#ff6b00" strokeWidth="1.2"/>
            {/* Wheels */}
            <circle cx="55" cy="55" r="14" fill="#0b0b0d" stroke="#ff6b00" strokeWidth="2.5"/>
            <circle cx="175" cy="55" r="14" fill="#0b0b0d" stroke="#ff6b00" strokeWidth="2.5"/>
            {/* Wheel Spokes (X shape) */}
            <path d="M48 48L62 62M62 48L48 62" stroke="#ff6b00" strokeWidth="2"/>
            <path d="M168 48L182 62M182 48L168 62" stroke="#ff6b00" strokeWidth="2"/>
            {/* Detail lines */}
            <path d="M20 50H210" stroke="#ff6b00" strokeWidth="1" strokeOpacity="0.3"/>
          </svg>
          <motion.div 
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-3 bg-brand-accent/20 blur-xl rounded-full" 
          />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-20 flex flex-col items-center gap-6"
      >
        <p className="text-zinc-600 font-bold uppercase tracking-[0.3em] text-[10px] animate-pulse">{t.common.loading}</p>
        <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
            className="h-full bg-brand-accent shadow-[0_0_20px_rgba(255,107,0,0.6)]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lang, setLang] = useState<Language>('ar');
  const [currency, setCurrency] = useState<Currency>('DH');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'All' | 'Economy' | 'Family' | 'Luxury' | 'Sedan' | 'SUV'>('All');
  const [selectedTransmission, setSelectedTransmission] = useState<'All' | 'Automatic' | 'Manual'>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'priceLow' | 'priceHigh'>('featured');
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<number>(2000);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'cars' | 'admin'>('home');
  const [liveCars, setLiveCars] = useState<Car[]>(CARS);
  const isHeaderScrolled = isScrolled || currentView === 'cars' || currentView === 'admin';

  useEffect(() => {
    if (window.location.hash === '#admin') {
      window.history.replaceState("", document.title, window.location.pathname + window.location.search);
    }
  }, []);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const q = query(collection(db, 'cars'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() } as Car));
      
      const mergedCars = CARS.map(defaultCar => {
        const dbCar = data.find(c => c.id === defaultCar.id);
        if (dbCar && (dbCar as any).isDeleted) return null;
        return dbCar ? dbCar : defaultCar;
      }).filter(Boolean) as Car[];
      const newCars = data.filter(dbCar => !CARS.some(c => c.id === dbCar.id) && !(dbCar as any).isDeleted);
      
      setLiveCars([...mergedCars, ...newCars]);
    }, (err) => console.log('Error fetching cars:', err));
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const heroImage = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2071";
    const carImages = liveCars.map(car => car.image);
    const allImages = [heroImage, ...carImages];

    let loadedCount = 0;
    
    const minTimer = new Promise(resolve => setTimeout(resolve, 1500));
    
    // Fallback timer just in case images take too long or fail
    const fallbackTimer = setTimeout(() => {
      setIsLoading(false);
    }, 6000);

    const imagePromises = allImages.map(src => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = resolve;
        img.onerror = resolve;
      });
    });

    Promise.all([...imagePromises, minTimer]).then(() => {
      clearTimeout(fallbackTimer);
      setIsLoading(false);
    });

    return () => clearTimeout(fallbackTimer);
  }, [liveCars]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const filteredCars = useMemo(() => {
    let result = liveCars.filter(car => {
      const matchesType = selectedType === 'All' || car.type === selectedType;
      const matchesTransmission = selectedTransmission === 'All' || car.specs.transmission === selectedTransmission;
      const matchesPrice = car.price <= priceRange;
      const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           car.type.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesType && matchesTransmission && matchesPrice && matchesSearch;
    });

    if (sortBy === 'priceLow') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceHigh') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [liveCars, selectedType, selectedTransmission, priceRange, sortBy, searchTerm]);

  const convertPrice = (price: number) => {
    return Math.round(price * EXCHANGE_RATES[currency]).toLocaleString();
  };

  if (currentView === 'admin') {
    return <AdminDashboard onBack={() => {
      window.history.pushState("", document.title, window.location.pathname + window.location.search);
      setCurrentView('home');
    }} />;
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300 overflow-x-hidden relative">
      <AnimatePresence>
        {isLoading && <LoadingScreen key="loader" t={t} />}
      </AnimatePresence>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedCar && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCar(null)}
              className="absolute inset-0 bg-black/95" 
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-5xl max-h-[90dvh] bg-[#09090b] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl flex flex-col lg:flex-row min-h-[500px]"
            >
              {/* Left Side: Car Image & Details */}
              <div className="relative h-64 sm:h-72 lg:h-auto shrink-0 lg:shrink lg:flex-1 overflow-hidden">
                <img 
                  src={selectedCar.image} 
                  alt={selectedCar.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-6 sm:bottom-12 left-6 right-6 sm:left-12 sm:right-12">
                   <h2 className="text-2xl sm:text-5xl lg:text-6xl font-black text-white italic tracking-tighter mb-2 sm:mb-4 leading-none select-none">{selectedCar.name}</h2>
                   <div className="flex items-center gap-3 sm:gap-6">
                     <span className="bg-brand-accent text-white text-[10px] sm:text-[11px] font-black px-4 sm:px-6 py-1.5 sm:py-2 rounded-xl uppercase italic tracking-widest">{t.fleet[selectedCar.type.toLowerCase() as keyof typeof t.fleet] || selectedCar.type}</span>
                     <span className="text-white font-black italic text-xl sm:text-3xl">{convertPrice(selectedCar.price)} <span className="text-brand-accent text-sm sm:text-base uppercase tracking-widest">{currency}/DAY</span></span>
                   </div>
                </div>
              </div>

              {/* Right Side: Form */}
              <div className="flex-1 min-h-0 p-6 sm:p-10 lg:p-16 text-right relative flex flex-col">
                <button 
                  onClick={() => setSelectedCar(null)}
                  className={`absolute top-6 sm:top-10 ${lang === 'ar' ? 'left-6 sm:left-10' : 'right-6 sm:right-10'} text-zinc-500 hover:text-white transition-colors z-20 bg-black/20 backdrop-blur-md rounded-full p-2`}
                >
                  <X size={24} />
                </button>

                <div className="relative z-10 w-full flex flex-col h-full min-h-0">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white italic tracking-tighter mb-2 sm:mb-4 leading-none shrink-0">{t.booking.title}</h3>
                  <p className="text-zinc-500 font-bold mb-6 sm:mb-10 text-sm sm:text-base leading-relaxed italic shrink-0">{t.booking.subtitle}</p>

                  <div className="flex-1 min-h-0 overflow-y-auto pr-2 pb-10 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-brand-accent/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-brand-accent/40">
                    <form className="space-y-6" onSubmit={async (e) => { 
                      e.preventDefault(); 
                      const formData = new FormData(e.currentTarget);
                      const name = formData.get('name') as string;
                      const phone = formData.get('phone') as string;
                      const departure = formData.get('departure') as string;
                      const returnDate = formData.get('returnDate') as string;
                      const email = formData.get('email') as string;
                      
                      const message = `*طلب حجز سيارة / Car Booking Request* 🚗\n\n*السيارة (Car)*: ${selectedCar?.name}\n*السعر (Price)*: ${selectedCar ? convertPrice(selectedCar.price) : ''} ${currency}/DAY\n\n*الاسم (Name)*: ${name}\n*الهاتف (Phone)*: ${phone}\n*الإيميل (Email)*: ${email || 'N/A'}\n*تاريخ الاستلام (Departure)*: ${departure}\n*تاريخ العودة (Return)*: ${returnDate}`;
                      
                      
                      const whatsappUrl = `https://wa.me/212661810017?text=${encodeURIComponent(message)}`;
                      
                      // Fire and forget Firebase write to not block the popup (critical for in-app browsers like FB)
                      addDoc(collection(db, 'bookings'), {
                        carId: selectedCar?.id || null,
                        carName: selectedCar?.name || null,
                        price: selectedCar?.price || null,
                        currency,
                        name,
                        phone,
                        email: email || null,
                        departure,
                        returnDate,
                        status: 'pending',
                        createdAt: new Date().toISOString(),
                      }).catch((error) => {
                         handleFirestoreError(error, OperationType.WRITE, 'bookings');
                      });
                      
                      // Use location.href instead of window.open for better in-app browser support
                      window.location.href = whatsappUrl;
                      
                      setBookingSuccess(true); 
                      setTimeout(() => { 
                        setSelectedCar(null); 
                        setBookingSuccess(false); 
                      }, 2500); 
                    }}>
                      <div className="space-y-3">
                        <label className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-600 block px-4 italic">{t.booking.form.name}</label>
                        <div className="relative">
                          <User size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600" />
                          <input type="text" name="name" required className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-8 py-5 pl-14 text-white font-black italic outline-none focus:border-brand-accent focus:bg-white/[0.05] transition-all text-base shadow-sm" />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-600 block px-4 italic">{t.booking.form.phone}</label>
                        <div className="relative">
                          <Phone size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600" />
                          <input type="tel" name="phone" required className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-8 py-5 pl-14 text-white font-black italic outline-none focus:border-brand-accent focus:bg-white/[0.05] transition-all text-base shadow-sm" />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <label className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-600 block px-4 italic">{t.hero.departure}</label>
                          <div className="relative">
                            <Calendar size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600" />
                            <input type="datetime-local" name="departure" required className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-8 py-5 pl-14 text-white font-black italic outline-none focus:border-brand-accent focus:bg-white/[0.05] transition-all text-xs sm:text-sm shadow-sm [color-scheme:dark]" />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <label className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-600 block px-4 italic">{t.hero.return}</label>
                          <div className="relative">
                            <Calendar size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600" />
                            <input type="datetime-local" name="returnDate" required className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-8 py-5 pl-14 text-white font-black italic outline-none focus:border-brand-accent focus:bg-white/[0.05] transition-all text-xs sm:text-sm shadow-sm [color-scheme:dark]" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-600 block px-4 italic">{t.booking.form.email}</label>
                        <div className="relative">
                          <Mail size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600" />
                          <input type="email" name="email" className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-8 py-5 pl-14 text-white font-black italic outline-none focus:border-brand-accent focus:bg-white/[0.05] transition-all text-base shadow-sm" />
                        </div>
                      </div>

                      <button 
                        className={`w-full py-6 rounded-2xl font-black uppercase italic tracking-[0.2em] text-sm shadow-2xl transition-all mt-8 active:scale-95 ${
                          bookingSuccess 
                          ? 'bg-green-500 text-white shadow-green-500/30' 
                          : 'bg-brand-accent text-white shadow-brand-accent/40 hover:brightness-110'
                        }`}
                      >
                        {bookingSuccess ? t.booking.form.success : t.booking.form.submit}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      {/* Floating Orbs Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div 
          animate={{ 
            x: [0, 100, 0], 
            y: [0, 50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.05) 0%, transparent 70%)' }} 
        />
        <motion.div 
          animate={{ 
            x: [0, -80, 0], 
            y: [0, 100, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[40%] -right-[5%] w-[30%] h-[30%] rounded-full" 
          style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.03) 0%, transparent 70%)' }} 
        />
      </div>

      {/* Navbar */}
      <nav id="navbar" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-3 px-4 lg:px-8 xl:px-12 ${
        isHeaderScrolled ? 'bg-white/95 border-b border-zinc-200' : 'bg-transparent'
      }`}>
        <div className="max-w-[100rem] mx-auto flex items-center justify-between h-14 lg:h-16 px-2 xl:px-6">
          
          {/* Logo - Far Right in RTL */}
          <div className="flex items-center gap-2 lg:gap-3 order-1 cursor-pointer" onClick={() => { setCurrentView('home'); window.scrollTo(0,0); }}>
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-brand-accent rounded-2xl flex items-center justify-center shadow-[0_0_25px_rgba(255,107,0,0.4)] border border-white/20 group transition-all hover:scale-110 active:scale-95">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <path d="M9 17h6" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <h1 className="font-black text-xl lg:text-2xl leading-tight uppercase italic tracking-tighter text-brand-accent whitespace-nowrap">
              Agder
            </h1>
          </div>
          
          {/* Desktop Navigation - Center */}
          <nav className="hidden xl:flex items-center gap-2 lg:gap-4 xl:gap-6 2xl:gap-8 order-2 flex-1 justify-center px-2">
            <a href="#fleet" onClick={(e) => { e.preventDefault(); setCurrentView('cars'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className={`text-[10px] xl:text-[11px] 2xl:text-xs font-bold hover:text-brand-accent transition-all duration-300 uppercase tracking-wider whitespace-nowrap ${isHeaderScrolled ? 'text-zinc-700' : 'text-white/90'}`}>{t.nav.fleet}</a>
            <a href="#services" onClick={(e) => { if(currentView === 'cars') { e.preventDefault(); setCurrentView('home'); setTimeout(() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'}), 100); } }} className={`text-[10px] xl:text-[11px] 2xl:text-xs font-bold hover:text-brand-accent transition-all duration-300 uppercase tracking-wider whitespace-nowrap ${isHeaderScrolled ? 'text-zinc-700' : 'text-white/90'}`}>{t.nav.features}</a>
            <a href="#faq" onClick={(e) => { if(currentView === 'cars') { e.preventDefault(); setCurrentView('home'); setTimeout(() => document.getElementById('faq')?.scrollIntoView({behavior: 'smooth'}), 100); } }} className={`text-[10px] xl:text-[11px] 2xl:text-xs font-bold hover:text-brand-accent transition-all duration-300 uppercase tracking-wider whitespace-nowrap ${isHeaderScrolled ? 'text-zinc-700' : 'text-white/90'}`}>{t.nav.faq}</a>
            <a href="#footer" onClick={(e) => { if(currentView === 'cars') { e.preventDefault(); setCurrentView('home'); setTimeout(() => document.getElementById('footer')?.scrollIntoView({behavior: 'smooth'}), 100); } }} className={`text-[10px] xl:text-[11px] 2xl:text-xs font-bold hover:text-brand-accent transition-all duration-300 uppercase tracking-wider whitespace-nowrap ${isHeaderScrolled ? 'text-zinc-700' : 'text-white/90'}`}>{t.nav.contact}</a>
          </nav>
          
          {/* UTILITY BUTTONS - Far Left in RTL */}
          <div className="flex items-center gap-2 lg:gap-4 order-last">
            <a href={WHATSAPP_LINK} target="_blank" rel="no-referrer"
               className="px-5 py-2.5 text-xs font-black rounded-xl bg-brand-accent text-white transition-all duration-300 shadow-lg shadow-brand-accent/20 whitespace-nowrap flex items-center gap-2 hidden sm:flex hover:scale-105 active:scale-95">
              <MessageCircle size={16} />
              <span>{t.nav.bookNow}</span>
            </a>
            
            <div className={`w-px h-5 mx-1 hidden sm:block ${isHeaderScrolled ? 'bg-zinc-200' : 'bg-white/20'}`}></div>
            
            {/* CURRENCY */}
            <div className="relative">
              <div 
                onClick={() => { setIsCurrencyOpen(!isCurrencyOpen); setIsLangOpen(false); }}
                className={`flex items-center gap-2 px-2 py-2 rounded-xl transition-all duration-200 cursor-pointer group border border-transparent ${isHeaderScrolled ? 'hover:bg-zinc-100' : 'hover:bg-white/10 hover:border-white/20'}`}
              >
                <DollarSign size={16} className={`group-hover:text-brand-accent ${isHeaderScrolled ? 'text-zinc-500' : 'text-white/70'}`} />
                <span className={`text-xs font-black tracking-tight ${isHeaderScrolled ? 'text-zinc-700' : 'text-white/90'}`}>{currency}</span>
              </div>
              <AnimatePresence>
                {isCurrencyOpen && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    className="absolute top-full mt-4 right-0 bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xl min-w-[120px] z-50 p-1"
                  >
                    {(['DH', 'USD', 'EUR'] as Currency[]).map((c) => (
                      <button
                         key={c}
                        onClick={() => { setCurrency(c); setIsCurrencyOpen(false); }}
                        className={`w-full text-left rtl:text-right px-5 py-3 text-xs font-bold transition-all rounded-xl ${currency === c ? 'bg-brand-accent text-white' : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'}`}
                      >
                        {c}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className={`w-px h-5 mx-1 ${isHeaderScrolled ? 'bg-zinc-200' : 'bg-white/20'}`}></div>
            
            {/* LANGUAGE */}
            <div className="relative">
              <div 
                onClick={() => { setIsLangOpen(!isLangOpen); setIsCurrencyOpen(false); }}
                className={`flex items-center gap-2 px-2 py-2 rounded-xl transition-all duration-200 cursor-pointer group border border-transparent ${isHeaderScrolled ? 'hover:bg-zinc-100' : 'hover:bg-white/10 hover:border-white/20'}`}
              >
                <Globe size={16} className={`group-hover:text-brand-accent ${isHeaderScrolled ? 'text-zinc-500' : 'text-white/70'}`} />
                <span className={`text-xs font-black tracking-tight ${isHeaderScrolled ? 'text-zinc-700' : 'text-white/90'}`}>{lang.toUpperCase()}</span>
              </div>
              <AnimatePresence>
                {isLangOpen && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    className="absolute top-full mt-4 right-0 bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-xl min-w-[150px] z-50 p-1"
                  >
                    {(['ar', 'en', 'fr'] as Language[]).map((l) => (
                      <button
                        key={l}
                        onClick={() => { setLang(l); setIsLangOpen(false); }}
                        className={`w-full text-left rtl:text-right px-5 py-3 text-xs font-bold transition-all rounded-xl ${lang === l ? 'bg-brand-accent text-white' : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'}`}
                      >
                        {l === 'ar' ? 'العربية' : l === 'en' ? 'English' : 'Français'}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`xl:hidden p-2 transition-colors ${isHeaderScrolled ? 'text-zinc-900 hover:text-brand-accent' : 'text-white hover:text-brand-accent'}`}
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-black/90 z-[100] xl:hidden"
          />
        )}
      </AnimatePresence>

      {/* Mobile menu Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: lang === 'ar' ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: lang === 'ar' ? '100%' : '-100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={`fixed inset-y-0 z-[110] ${lang === 'ar' ? 'right-0' : 'left-0'} w-[85%] max-w-sm bg-zinc-950 border-x border-white/10 flex flex-col p-8 xl:hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]`}
          >
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center">
                  <CarFront size={18} className="text-white" />
                </div>
                <span className="font-black text-lg text-white italic">Agder</span>
              </div>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {[
                { href: "#fleet", label: t.nav.fleet },
                { href: "#services", label: t.nav.features },
                { href: "#faq", label: t.nav.faq },
                { href: "#footer", label: t.nav.contact }
              ].map((item, idx) => (
                <motion.a
                  key={idx}
                  initial={{ opacity: 0, x: lang === 'ar' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  onClick={() => setIsMenuOpen(false)} 
                  href={item.href} 
                  className="group flex items-center justify-between py-4 border-b border-white/5 hover:text-brand-accent transition-all"
                >
                  <span className="text-lg font-black uppercase tracking-tighter italic">{item.label}</span>
                  <ChevronRight size={18} className="text-zinc-600 group-hover:text-brand-accent group-hover:translate-x-1 transition-all" />
                </motion.a>
              ))}
            </div>

            <div className="mt-auto space-y-6">
              <a href={WHATSAPP_LINK} target="_blank" rel="no-referrer" className="w-full bg-brand-accent py-5 rounded-2xl text-center text-sm font-black uppercase tracking-[0.2em] text-white flex items-center justify-center gap-3 shadow-xl shadow-brand-accent/20">
                <MessageCircle size={20} />
                <span>{t.nav.bookNow}</span>
              </a>
              
              <div className="pt-6 border-t border-white/5 flex justify-center gap-6">
                <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Instagram size={20} /></a>
                <a href="https://web.facebook.com/profile.php?id=100091420788556" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors"><Facebook size={20} /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {currentView === 'home' && (
        <>
          {/* Hero Section */}
          <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2071" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/45 to-[#ffffff]" />
        </div>

        <div className="relative z-10 text-center max-w-7xl mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2.5 bg-white/10 rounded-full border border-white/10">
              <div className="w-2 h-2 rounded-full bg-brand-accent shadow-[0_0_15px_rgba(255,107,0,1)] animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/90 italic">{t.hero.premiumService}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
            className="mb-8 lg:mb-10 px-4"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-[6rem] xl:text-[7rem] font-black mb-0 uppercase italic tracking-tighter text-white drop-shadow-2xl leading-[0.9]">
               {t.hero.main}
            </h1>
            <h2 className="text-4xl sm:text-5xl lg:text-[5rem] xl:text-[6rem] font-black text-brand-accent uppercase tracking-tight italic drop-shadow-md leading-[1]">
              {t.hero.accent}.
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="flex flex-col items-center gap-6 mb-16 lg:mb-20"
          >
            <p className="text-sm sm:text-base lg:text-lg font-bold text-gray-300 max-w-2xl mx-auto leading-relaxed italic opacity-80">
              {t.hero.subtitle}
            </p>
          </motion.div>

          {/* Reservation Bar - Refined for Image 2 style */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="relative w-full max-w-6xl mx-auto mb-20 px-4"
            dir="rtl"
          >
            <div className="absolute inset-0 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)' }} />
            
            <div className="relative bg-white rounded-[2rem] border border-zinc-200 shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-2 lg:p-3 overflow-hidden">
              <div className="flex flex-col xl:flex-row items-stretch divide-y xl:divide-y-0 xl:divide-x xl:divide-x-reverse divide-zinc-100">
                
                {/* Location Section */}
                <div className="flex-1 min-w-0 px-6 sm:px-8 py-5 sm:py-6 flex items-center gap-4 sm:gap-6 hover:bg-zinc-50 transition-all cursor-pointer group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-zinc-100 rounded-full flex items-center justify-center group-hover:bg-brand-accent/10 transition-colors shrink-0">
                    <MapPin size={20} className="text-brand-accent group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="text-right flex-1 truncate">
                    <p className="text-[10px] sm:text-[11px] text-zinc-500 font-bold mb-1.5">{t.hero.pickup}</p>
                    <input 
                      type="text" 
                      placeholder={t.hero.placeholder} 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="bg-transparent border-none outline-none text-xs sm:text-sm xl:text-base font-bold w-full placeholder-zinc-400 text-zinc-900" 
                    />
                  </div>
                </div>

                {/* Dates Container - Horizontal on larger screens, Grid 2x1 on small mobile */}
                <div className="flex-[2] flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-zinc-100">
                  <div className="flex-1 px-4 sm:px-8 py-5 sm:py-6 flex flex-col sm:flex-row items-center gap-3 sm:gap-6 hover:bg-zinc-50 transition-all cursor-pointer group min-w-0">
                    <div className="w-9 h-9 sm:w-12 sm:h-12 bg-zinc-100 rounded-full flex items-center justify-center group-hover:bg-brand-accent/10 transition-colors shrink-0">
                      <Calendar size={18} className="text-brand-accent group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-center sm:text-right flex-1 min-w-0">
                      <p className="text-[10px] sm:text-[11px] text-zinc-500 font-bold mb-1.5 truncate">{t.hero.departure}</p>
                      <input type="datetime-local" className="bg-transparent border-none outline-none text-[11px] sm:text-[12px] font-bold w-full text-zinc-900 [color-scheme:light] cursor-pointer" />
                    </div>
                  </div>
                  
                  <div className="flex-1 px-4 sm:px-8 py-5 sm:py-6 flex flex-col sm:flex-row items-center gap-3 sm:gap-6 hover:bg-zinc-50 transition-all cursor-pointer group min-w-0">
                    <div className="w-9 h-9 sm:w-12 sm:h-12 bg-zinc-100 rounded-full flex items-center justify-center group-hover:bg-brand-accent/10 transition-colors shrink-0">
                      <Calendar size={18} className="text-brand-accent group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="text-center sm:text-right flex-1 min-w-0">
                      <p className="text-[10px] sm:text-[11px] text-zinc-500 font-bold mb-1.5 truncate">{t.hero.return}</p>
                      <input type="datetime-local" className="bg-transparent border-none outline-none text-[11px] sm:text-[12px] font-bold w-full text-zinc-900 [color-scheme:light] cursor-pointer" />
                    </div>
                  </div>
                </div>

                {/* Search Button Section */}
                <div className="xl:w-72 p-2 xl:p-2">
                  <button 
                    onClick={() => {
                      const fleetSection = document.getElementById('fleet');
                      if (fleetSection) {
                        fleetSection.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="w-full h-full bg-brand-accent text-white px-6 sm:px-10 py-5 xl:py-0 rounded-[1.5rem] font-black text-sm flex items-center justify-center gap-3 sm:gap-4 hover:bg-zinc-900 transition-colors shadow-lg shadow-brand-accent/20 active:scale-95 group"
                  >
                    <span className="hidden sm:inline">{t.hero.search}</span>
                    <Search size={20} strokeWidth={2.5} className="group-hover:scale-110 transition-transform" />
                    <span className="sm:hidden">{t.hero.search}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Stats & Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="flex flex-col md:flex-row items-center justify-center gap-16 mb-24"
          >
            <div className="flex items-center gap-16 text-zinc-600">
              <div className="flex flex-col items-center gap-2">
                <span className="text-3xl lg:text-4xl font-black text-zinc-900 tracking-tighter leading-none">+60</span>
                <span className="text-[11px] uppercase font-bold tracking-widest text-zinc-500">{t.common.cars}</span>
              </div>
              <div className="w-px h-12 bg-zinc-300" />
              <div className="flex flex-col items-center gap-2">
                <span className="text-3xl lg:text-4xl font-black text-zinc-900 tracking-tighter leading-none">5K+</span>
                <span className="text-[11px] uppercase font-bold tracking-widest text-zinc-500">{t.stats.clients}</span>
              </div>
            </div>

            <a href="#fleet" className="flex items-center gap-5 group border border-zinc-200 px-6 py-3 rounded-full bg-white hover:bg-zinc-50 transition-all shadow-sm">
              <span className="text-[12px] font-bold text-zinc-900">{t.stats.explore}</span>
              <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                <ChevronRight size={16} className="text-white" />
              </div>
            </a>
          </motion.div>
        </div>
      </section>


      {/* Value Propositions - Premium Refined */}
      <section id="services" className="py-24 lg:py-32 bg-white relative overflow-hidden text-center lg:text-right" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 lg:px-12 relative z-10">
          <div className="text-center mb-16 lg:mb-24">
            <h2 className="text-3xl lg:text-5xl font-black text-zinc-900 mb-4 uppercase tracking-tighter">
              {t.services.title.split(' ').slice(0, -1).join(' ')} <span className="text-brand-accent">{t.services.title.split(' ').slice(-1)}</span>
            </h2>
            <div className="w-20 h-1 bg-brand-accent mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUE_PROPS.map((prop, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: idx * 0.1,
                  type: "spring",
                  bounce: 0.3
                }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="bg-zinc-50 border border-zinc-200 p-10 rounded-[2rem] hover:border-brand-accent/30 hover:shadow-xl transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute left-4 -bottom-4 text-zinc-200 text-8xl font-black italic select-none z-0 pointer-events-none">0{idx + 1}</div>
                <div className="relative z-10 w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-10 group-hover:bg-brand-accent group-hover:rotate-[360deg] transition-all duration-700 shadow-sm border border-zinc-200">
                  {prop.iconName === 'Plane' && <Plane className="text-brand-accent group-hover:text-white" />}
                  {prop.iconName === 'ShieldCheck' && <ShieldCheck className="text-brand-accent group-hover:text-white" />}
                  {prop.iconName === 'Headphones' && <Headphones className="text-brand-accent group-hover:text-white" />}
                  {prop.iconName === 'CarFront' && <CarFront className="text-brand-accent group-hover:text-white" />}
                </div>
                <h3 className="relative z-10 text-xl font-bold text-zinc-900 mb-3 tracking-tight">{t.services[prop.key].title}</h3>
                <p className="relative z-10 text-zinc-600 text-xs font-medium leading-relaxed">{t.services[prop.key].desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
        </>
      )}

      {/* Fleet Section - Premium Grid */}
      <section id="fleet" className={`py-24 lg:py-32 bg-[#FAFAFA] relative ${currentView === 'cars' ? 'pt-24 lg:pt-32 min-h-screen' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-12">
          
          {currentView === 'cars' && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-8 flex"
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
            >
              <button 
                onClick={() => {
                  setCurrentView('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-zinc-200 text-zinc-600 rounded-full font-bold text-sm hover:bg-zinc-50 hover:text-zinc-900 transition-colors shadow-sm group"
              >
                <ArrowLeft size={18} className={`transition-transform ${lang === 'ar' ? 'group-hover:translate-x-1 rotate-180' : 'group-hover:-translate-x-1'}`} />
                {t.common.back}
              </button>
            </motion.div>
          )}

          <div className="flex flex-col items-center text-center mb-16 lg:mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-black mb-4 uppercase tracking-tighter text-zinc-900">
                {t.fleet.title} <span className="text-brand-accent">{t.fleet.accent}</span>
              </h2>
              <p className="text-zinc-500 text-sm font-bold uppercase tracking-[0.2em] mb-12">{t.fleet.subtitle}</p>
            </motion.div>

            {/* New Filter Control Center - Light Theme Precision */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="w-full bg-white rounded-[2rem] p-6 lg:p-8 border border-zinc-200 shadow-[0_10px_40px_rgba(0,0,0,0.04)] space-y-6"
              dir="rtl"
            >
              <div className="flex flex-col gap-6">
                {/* Main Filter Labels & Buttons */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                  {/* Category Filter Group */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
                    <div className="flex items-center gap-2 px-5 py-2.5 bg-zinc-50 rounded-[1rem] border border-zinc-200 shrink-0 self-start sm:self-auto">
                      <Filter size={16} className="text-zinc-900" />
                      <span className="text-[10px] font-black w-24 uppercase tracking-[0.2em] text-zinc-900">{t.fleet.filters}</span>
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                       {(['All', 'Economy', 'Family', 'Sedan', 'SUV', 'Luxury'] as const).map((type) => {
                        const labelAr = type === 'All' ? t.fleet.all : type === 'Economy' ? t.fleet.economy : type === 'Family' ? t.fleet.family : type === 'Sedan' ? t.fleet.sedan : type === 'SUV' ? t.fleet.suv : t.fleet.luxury;
                        return (
                        <button
                          key={type}
                          onClick={() => setSelectedType(type)}
                          className={`px-4 sm:px-5 py-2.5 rounded-full text-[12px] font-bold transition-all duration-300 relative ${
                            selectedType === type 
                              ? 'text-white' 
                              : 'text-zinc-600 hover:text-zinc-900 bg-zinc-50'
                          }`}
                        >
                          <span className="relative z-10">{labelAr}</span>
                          {selectedType === type && (
                            <motion.div 
                              layoutId="activeCategoryFilterLight"
                              className="absolute inset-0 bg-brand-accent rounded-full z-0 shadow-md shadow-brand-accent/20"
                              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                            />
                          )}
                        </button>
                      )})}
                    </div>
                  </div>

                  {/* Divider - Hidden on Mobile/Tablet */}
                  <div className="hidden lg:block w-px h-8 bg-zinc-200" />

                  {/* Transmission Filter Group */}
                  <div className="flex items-center gap-1.5 bg-zinc-50 p-1.5 sm:p-2 rounded-full border border-zinc-200">
                    {(['Manual', 'Automatic', 'All'] as const).map((trans) => {
                        const labelTransAr = trans === 'All' ? t.fleet.all : trans === 'Automatic' ? t.fleet.auto : t.fleet.manual;
                        return (
                      <button
                        key={trans}
                        onClick={() => setSelectedTransmission(trans)}
                        className={`px-4 sm:px-6 py-2.5 rounded-full text-[12px] font-bold transition-all duration-300 relative ${
                          selectedTransmission === trans 
                            ? 'text-zinc-900 shadow-sm bg-white' 
                            : 'text-zinc-500 hover:text-zinc-900'
                        }`}
                      >
                        <span className="relative z-10">
                          {labelTransAr}
                        </span>
                        {selectedTransmission === trans && (
                          <motion.div 
                            layoutId="activeTransFilterLight"
                            className="absolute inset-0 bg-white rounded-full z-0 shadow-sm"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                      </button>
                    )})}
                  </div>
                </div>

                {/* Second Row: Price Slider & Sorting */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-end pt-6 border-t border-zinc-100">


                  {/* Sorting Section */}
                  <div className="relative z-40 w-full">
                    <div className="flex items-center justify-end gap-2 mb-2 px-2 rtl:flex-row-reverse">
                       <ArrowUpDown size={14} className="text-zinc-400" />
                       <span className="text-[10px] font-bold text-zinc-500 uppercase">{t.fleet.sortBy}</span>
                    </div>
                    <div className="relative">
                      <button 
                        onClick={() => setIsSortOpen(!isSortOpen)}
                        className="w-full bg-zinc-50 rounded-[1rem] p-3 flex items-center justify-between border border-zinc-200 hover:border-zinc-300 transition-all text-[12px] font-bold text-zinc-900 group"
                      >
                        <span className="flex items-center gap-3">
                           {sortBy === 'featured' ? t.fleet.featured : sortBy === 'priceLow' ? t.fleet.priceLow : t.fleet.priceHigh}
                        </span>
                        <ChevronDown size={18} className={`text-zinc-400 transition-transform duration-500 ${isSortOpen ? 'rotate-180' : ''}`} />
                      </button>
                      
                      <AnimatePresence>
                        {isSortOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.98 }}
                            className="absolute top-full right-0 left-0 mt-2 bg-white border border-zinc-200 rounded-[1rem] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] z-[70] p-2"
                          >
                            {(['featured', 'priceLow', 'priceHigh'] as const).map((opt) => (
                              <button
                                key={opt}
                                onClick={() => { setSortBy(opt); setIsSortOpen(false); }}
                                className={`w-full text-right px-4 py-3 text-[12px] font-bold rounded-xl transition-all duration-300 ${
                                  sortBy === opt 
                                    ? 'bg-zinc-50 text-brand-accent' 
                                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50'
                                }`}
                              >
                                {opt === 'featured' ? t.fleet.featured : opt === 'priceLow' ? t.fleet.priceLow : t.fleet.priceHigh}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Price Section */}
                  <div className="w-full">
                    <div className="flex items-center justify-between mb-2 px-2 rtl:flex-row-reverse">
                       <span className="text-[10px] font-bold text-zinc-500">{t.fleet.priceMax}</span>
                       <div className="text-left font-bold text-zinc-900 text-[12px]">
                         {convertPrice(priceRange)} <span className="text-brand-accent">{currency}/{t.common.perDay}</span>
                       </div>
                    </div>
                    <div className="relative px-3 pb-3 mt-4">
                      <input 
                        type="range" 
                        min="200" 
                        max="4000" 
                        step="50"
                        value={priceRange}
                        onChange={(e) => setPriceRange(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-zinc-200 rounded-full appearance-none cursor-pointer accent-brand-accent hover:accent-brand-accent transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" dir="rtl">
            <AnimatePresence mode="popLayout">
              {(currentView === 'home' ? filteredCars.slice(0, 6) : filteredCars).map((car) => (
                <div
                  key={car.id}
                  className="group bg-white rounded-[1.5rem] border border-zinc-200 overflow-hidden hover:shadow-xl hover:border-brand-accent/20 transition-all duration-500 flex flex-col fade-in-up"
                >
                  <div className="relative aspect-[16/11] overflow-hidden bg-[#FAFAFA] border-b border-zinc-100 flex items-center justify-center">
                    <img 
                      src={car.image} 
                      alt={car.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-4 right-4 z-10 flex gap-2">
                       <span className="px-3 py-1 bg-white border border-zinc-200 text-zinc-600 shadow-[0_2px_10px_rgba(0,0,0,0.02)] text-[10px] font-bold rounded-full">
                         {t.fleet[car.type.toLowerCase() as keyof typeof t.fleet] || car.type}
                       </span>
                    </div>
                    <div className="absolute top-4 left-4 z-10">
                       <span className="flex items-center gap-1 px-2 py-1 bg-white border border-zinc-200 text-zinc-900 shadow-[0_2px_10px_rgba(0,0,0,0.02)] text-[11px] font-black rounded-full">
                         4.8 <Star size={12} className="text-brand-accent fill-brand-accent" />
                       </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-1">
                    <div className="mb-4">
                      <h3 className="text-[1.25rem] font-bold text-zinc-900 uppercase">
                        {car.name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-6 text-center">
                      <div className="flex flex-col items-center justify-center p-2 bg-zinc-50 border border-zinc-100 rounded-xl gap-1">
                        <Users size={16} className="text-zinc-600" />
                        <span className="text-[10px] font-bold text-zinc-600 leading-none mt-1">{car.specs.passengers} {t.common.seats}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center p-2 bg-zinc-50 border border-zinc-100 rounded-xl gap-1">
                        <Settings2 size={16} className="text-zinc-600" />
                        <span className="text-[10px] font-bold text-zinc-600 leading-none mt-1">{car.specs.transmission === 'Automatic' ? t.fleet.auto : t.fleet.manual}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center p-2 bg-zinc-50 border border-zinc-100 rounded-xl gap-1">
                        <Briefcase size={16} className="text-zinc-600" />
                        <span className="text-[10px] font-bold text-zinc-600 leading-none mt-1">{car.specs.doors} {t.common.doors}</span>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-5 border-t border-zinc-100">
                      <div>
                        <span className="text-2xl font-black text-brand-accent">{convertPrice(car.price)}</span>
                        <span className="text-[11px] text-zinc-500 font-bold ml-1">{currency}/{t.common.perDay}</span>
                      </div>
                      <button 
                        onClick={() => {
                          setSelectedCar(car);
                          setBookingSuccess(false);
                        }}
                        className="px-6 py-3 bg-zinc-900 text-white rounded-[0.8rem] text-[12px] font-black hover:bg-brand-accent transition-colors shadow-md shadow-zinc-900/10 active:scale-95"
                      >
                        {t.fleet.book}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </AnimatePresence>
          </div>

          {/* View All Cars Button */}
          {currentView === 'home' && filteredCars.length > 6 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 flex justify-center"
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
            >
              <button 
                onClick={() => {
                  setSelectedType('All');
                  setSelectedTransmission('All');
                  setSearchTerm('');
                  setPriceRange(4000);
                  setCurrentView('cars');
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }}
                className="flex items-center gap-3 px-8 py-4 bg-zinc-900 text-white rounded-full font-bold text-[14px] hover:bg-brand-accent transition-colors shadow-sm group"
              >
                <span className={`transition-transform ${lang === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`}>
                  {t.common.viewAll}
                </span>
                <ArrowLeft size={18} className={`transition-transform ${lang === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1 rotate-180'}`} />
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {currentView === 'home' && (
        <>
          {/* Testimonials Section */}
          <section className="py-32 relative bg-white overflow-hidden border-t border-zinc-100">
           <div className="max-w-7xl mx-auto px-4 lg:px-12 relative z-10" dir="rtl">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-24"
              >
                <div className="w-20 h-1 bg-brand-accent mx-auto mb-10" />
                <h2 className="text-4xl sm:text-5xl font-black text-zinc-900 tracking-tighter mb-6 uppercase">
                   {t.testimonials.title.split(' ').slice(0, -1).join(' ')} <span className="text-brand-accent">{t.testimonials.title.split(' ').slice(-1)}</span>
                </h2>
                <p className="text-zinc-500 text-sm font-bold uppercase tracking-[0.2em] mb-4">{t.testimonials.subtitle}</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.testimonials.items.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 }}
                     className="bg-zinc-50 border border-zinc-200 rounded-[2.5rem] p-10 flex flex-col gap-6 hover:shadow-xl hover:border-brand-accent/20 transition-all duration-500 group relative overflow-hidden"
                  >
                    <div className="flex gap-1.5 mb-2">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="#ff6b00" stroke="none" className="drop-shadow-sm" />
                      ))}
                    </div>
                    <blockquote className="text-lg font-bold text-zinc-700 leading-relaxed mb-6 flex-1">
                       "{item.text}"
                    </blockquote>
                    <div className="mt-auto flex items-center gap-5">
                       <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center font-black text-xl text-brand-accent border border-zinc-200 group-hover:bg-brand-accent group-hover:text-white transition-all duration-500 shadow-sm">
                         {item.name[0]}
                       </div>
                       <div>
                         <p className="text-zinc-900 text-base font-bold tracking-tight">{item.name}</p>
                         <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.2em]">{item.role}</p>
                       </div>
                    </div>
                    <div className="absolute top-8 left-8 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
                       <Quote size={60} className="text-zinc-900 rotate-180" />
                    </div>
                  </motion.div>
                ))}
              </div>
           </div>
        </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-[#FAFAFA] border-t border-zinc-100 flex flex-col items-center">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 w-full" dir="rtl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl font-black mb-6 uppercase tracking-tighter text-zinc-900">
              {t.faqSection.title}
            </h2>
            <div className="w-20 h-1.5 bg-brand-accent mx-auto rounded-full" />
          </motion.div>

          <div className="space-y-2">
            {t.faqSection.items.map((item, index) => (
              <FAQAccordionItem key={index} item={item} />
            ))}
          </div>
        </div>
      </section>
        </>
      )}

        {/* Footer - Redesigned */}
        <footer id="footer" className="bg-[#050505] pt-24 pb-12 relative overflow-hidden border-t border-white/5">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-accent/40 to-transparent" />
          
          <div className="max-w-7xl mx-auto px-4 lg:px-12 relative z-10 w-full mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 w-full">
              
              {/* Column 1: Logo and About */}
              <div className="flex flex-col space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-accent rounded-[1rem] flex items-center justify-center border border-white/20">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                        <circle cx="7" cy="17" r="2" />
                        <path d="M9 17h6" />
                        <circle cx="17" cy="17" r="2" />
                      </svg>
                  </div>
                  <h2 className="text-3xl font-black italic uppercase tracking-tighter leading-none text-white">
                    Agder
                  </h2>
                </div>
                <p className="text-zinc-500 font-medium text-sm leading-relaxed max-w-sm">
                  {t.footer.about}
                </p>
                <div className="flex gap-4 pt-2">
                     {[
                       { icon: <Instagram size={18} />, label: 'Instagram', href: 'https://instagram.com' },
                       { icon: <Facebook size={18} />, label: 'Facebook', href: 'https://web.facebook.com/profile.php?id=100091420788556' },
                       { icon: <MessageCircle size={18} />, label: 'WhatsApp', href: WHATSAPP_LINK }
                     ].map((social, i) => (
                     <a key={i} href={social.href || "#"} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-zinc-500 hover:text-white hover:bg-brand-accent hover:border-brand-accent transition-all duration-300">
                        <span className="sr-only">{social.label}</span>
                        {social.icon}
                     </a>
                   ))}
                </div>
              </div>

              {/* Column 2 & 3: Links */}
              {t.footer.links.map((group, idx) => (
                <div key={idx} className="flex flex-col">
                  <h3 className="text-white font-black italic uppercase tracking-[0.1em] text-sm mb-6">
                    {group.title}
                  </h3>
                  <ul className="space-y-4">
                    {group.items.map((link, lIdx) => (
                      <li key={lIdx}>
                        <a 
                          href={link.href} 
                          onClick={(e) => {
                            if (link.href === '#admin') {
                              e.preventDefault();
                              setCurrentView('admin');
                              window.scrollTo({top: 0, behavior: 'smooth'});
                            }
                          }}
                          className="text-zinc-400 hover:text-brand-accent transition-colors flex items-center gap-2 group text-sm"
                        >
                          <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-brand-accent rtl:rotate-180" />
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Column 4: Contact Info */}
              <div className="flex flex-col space-y-6">
                  <h3 className="text-white font-black italic uppercase tracking-[0.1em] text-sm mb-2">
                    {t.contact.title}
                  </h3>
                  
                  <a href="tel:+212661810017" className="flex gap-4 group cursor-pointer w-fit">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-accent shrink-0 group-hover:bg-brand-accent group-hover:text-white transition-all">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-zinc-600 text-[10px] font-bold uppercase mb-0.5">{t.contact.phone.title}</p>
                      <p className="text-white text-sm font-semibold hover:text-brand-accent transition-colors rtl:text-right ltr:text-left"><span dir="ltr">+212 661-810017</span></p>
                    </div>
                  </a>

                  <a href="mailto:ali.azbroy.1988@gmail.com" className="flex gap-4 group cursor-pointer w-fit">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-accent shrink-0 group-hover:bg-brand-accent group-hover:text-white transition-all">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-zinc-600 text-[10px] font-bold uppercase mb-0.5">{t.contact.email.title}</p>
                      <p className="text-white text-sm font-semibold hover:text-brand-accent transition-colors rtl:text-right ltr:text-left"><span dir="ltr">ali.azbroy.1988<br/>@gmail.com</span></p>
                    </div>
                  </a>

                  <a href="https://maps.app.goo.gl/P3P1oYVqK7m8DDBf6" target="_blank" rel="noreferrer" className="flex gap-4 group cursor-pointer w-fit">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brand-accent shrink-0 group-hover:bg-brand-accent group-hover:text-white transition-all">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-zinc-600 text-[10px] font-bold uppercase mb-0.5">{t.contact.address.title}</p>
                      <p className="text-white text-sm font-semibold max-w-[200px] leading-snug hover:text-brand-accent transition-colors">{t.contact.address.text}</p>
                    </div>
                  </a>
              </div>

            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="max-w-7xl mx-auto px-4 lg:px-12 border-t border-white/5 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-zinc-600 font-medium text-xs text-center md:text-left">
                  &copy; {new Date().getFullYear()} Agder. All rights reserved.
                </p>
                <div className="flex items-center gap-6">
                   <a 
                     href="#admin" 
                     onClick={(e) => {
                       e.preventDefault();
                       setCurrentView('admin');
                       window.scrollTo({top: 0, behavior: 'smooth'});
                     }}
                     className="flex items-center gap-2 text-zinc-600 hover:text-brand-accent transition-colors text-xs font-medium cursor-pointer"
                   >
                     <Shield size={14} />
                     لوحة التحكم
                   </a>
                </div>
            </div>
          </div>
        </footer>
      </div>
    );
  }
