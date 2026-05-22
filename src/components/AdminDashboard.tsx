import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, updateDoc, doc, addDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings, Car as CarIcon, Users, Receipt, CalendarClock, CreditCard, ChevronRight, 
  Phone, Mail, Clock, CheckCircle, XCircle, ArrowLeft, LayoutDashboard, Fuel, Key, Check, Plus, Edit2, FileText, Trash2 
} from 'lucide-react';
import { CARS } from '../constants';

interface Booking {
  id: string;
  carName: string;
  price: number;
  currency: string;
  name: string;
  phone: string;
  email: string | null;
  departure: string;
  returnDate: string;
  status: string;
  createdAt: string;
}

const TRANSLATIONS: Record<string, any> = {
  fr: {
    dashboard: 'Tableau de Bord',
    mainMenu: 'Menu Principal',
    overview: "Vue d'ensemble de l'activité de l'agence.",
    bookings: 'Réservations',
    myContracts: 'Mes Contrats',
    myVehicles: 'Mes Véhicules',
    clients: 'Clients',
    settings: 'Paramètres',
    revenue: 'Revenus (30j)',
    bookingsCount: 'Réservations (30j)',
    occupancy: "Taux d'occupation",
    requests: 'Demandes de Réservation',
    noBookings: 'Aucune réservation.',
    noContracts: 'Aucun contrat actif.',
    noClients: 'Aucun client.',
    saveSettings: 'Sauvegarder les Paramètres',
    dashboardLang: 'Langue du Tableau de Bord',
    newPassword: 'Nouveau Mot de Passe (laisser vide pour ne pas modifier)',
    deleteBooking: 'Êtes-vous sûr de vouloir supprimer cette réservation ?',
    deleteCar: 'Êtes-vous sûr de vouloir supprimer ce véhicule ?',
    logout: 'Retour au site',
    metrics: 'MÉTRIQUES',
    successSave: 'Paramètres enregistrés avec succès!',
    changePasswordMin: 'Nouveau mot de passe',
    save: 'Enregistrer',
    cancel: 'Annuler',
    addVehicle: 'Ajouter Véhicule',
    noVehicles: 'Aucun véhicule.',
    available: 'Disponible',
    perDay: '/ JOUR',
    dh: 'DH',
    diesel: 'Diesel',
    petrol: 'Essence',
    electric: 'Électrique',
    hybrid: 'Hybride',
    manual: 'Manuel',
    automatic: 'Auto',
    editVehicle: 'Modifier le Véhicule',
    addVehicleModal: 'Ajouter un Véhicule',
    vehicleName: 'Nom du Véhicule',
    category: 'Catégorie',
    pricePerDay: 'Prix par jour (DH)',
    imageUrl: "URL de l'image (Transparente)",
    specifications: 'Spécifications',
    seats: 'Places',
    doors: 'Portes',
    transmission: 'Transmission',
    fuel: 'Carburant',
    economy: 'Économique',
    family: 'Familiale',
    luxury: 'Luxe',
    sedan: 'Berline',
    suv: 'SUV'
  },
  en: {
    dashboard: 'Dashboard',
    mainMenu: 'Main Menu',
    overview: "Overview of agency activity.",
    bookings: 'Bookings',
    myContracts: 'My Contracts',
    myVehicles: 'My Vehicles',
    clients: 'Clients',
    settings: 'Settings',
    revenue: 'Revenue (30d)',
    bookingsCount: 'Bookings (30d)',
    occupancy: "Occupancy Rate",
    requests: 'Booking Requests',
    noBookings: 'No bookings.',
    noContracts: 'No active contracts.',
    noClients: 'No clients.',
    saveSettings: 'Save Settings',
    dashboardLang: 'Dashboard Language',
    newPassword: 'New Password (leave empty to keep current)',
    deleteBooking: 'Are you sure you want to delete this booking?',
    deleteCar: 'Are you sure you want to delete this vehicle?',
    logout: 'Back to site',
    metrics: 'METRICS',
    successSave: 'Settings saved successfully!',
    changePasswordMin: 'New password',
    save: 'Save',
    cancel: 'Cancel',
    addVehicle: 'Add Vehicle',
    noVehicles: 'No vehicles.',
    available: 'Available',
    perDay: '/ DAY',
    dh: 'DH',
    diesel: 'Diesel',
    petrol: 'Petrol',
    electric: 'Electric',
    hybrid: 'Hybrid',
    manual: 'Manual',
    automatic: 'Auto',
    editVehicle: 'Edit Vehicle',
    addVehicleModal: 'Add Vehicle',
    vehicleName: 'Vehicle Name',
    category: 'Category',
    pricePerDay: 'Price per day (DH)',
    imageUrl: 'Image URL (Transparent)',
    specifications: 'Specifications',
    seats: 'Seats',
    doors: 'Doors',
    transmission: 'Transmission',
    fuel: 'Fuel',
    economy: 'Economy',
    family: 'Family',
    luxury: 'Luxury',
    sedan: 'Sedan',
    suv: 'SUV'
  },
  ar: {
    dashboard: 'لوحة القيادة',
    mainMenu: 'القائمة الرئيسية',
    overview: "نظرة عامة على نشاط الوكالة.",
    bookings: 'الحجوزات',
    myContracts: 'عقودي',
    myVehicles: 'مركباتي',
    clients: 'العملاء',
    settings: 'الإعدادات',
    revenue: 'الإيرادات (30 يوم)',
    bookingsCount: 'الحجوزات (30 يوم)',
    occupancy: "معدل الإشغال",
    requests: 'طلبات الحجز',
    noBookings: 'لا توجد حجوزات.',
    noContracts: 'لا توجد عقود نشطة.',
    noClients: 'لا يوجد عملاء.',
    saveSettings: 'حفظ الإعدادات',
    dashboardLang: 'لغة لوحة القيادة',
    newPassword: 'كلمة مرور جديدة (اتركه فارغاً للاحتفاظ بالحال)',
    deleteBooking: 'هل أنت متأكد أنك تريد حذف هذا الحجز؟',
    deleteCar: 'هل أنت متأكد أنك تريد حذف هذه المركبة؟',
    logout: 'العودة للموقع',
    metrics: 'المقاييس',
    successSave: 'تم حفظ الإعدادات بنجاح!',
    changePasswordMin: 'كلمة مرور جديدة',
    save: 'حفظ',
    cancel: 'إلغاء',
    addVehicle: 'إضافة مركبة',
    noVehicles: 'لا توجد مركبات.',
    available: 'متاح',
    perDay: '/ يوم',
    dh: 'درهم',
    diesel: 'ديزل',
    petrol: 'بنزين',
    electric: 'كهربائي',
    hybrid: 'هجين',
    manual: 'يدوي',
    automatic: 'أوتوماتيك',
    editVehicle: 'تعديل المركبة',
    addVehicleModal: 'إضافة مركبة',
    vehicleName: 'اسم المركبة',
    category: 'الفئة',
    pricePerDay: 'السعر في اليوم (درهم)',
    imageUrl: 'رابط الصورة (شفافة)',
    specifications: 'المواصفات',
    seats: 'المقاعد',
    doors: 'الأبواب',
    transmission: 'ناقل الحركة',
    fuel: 'الوقود',
    economy: 'اقتصادية',
    family: 'عائلية',
    luxury: 'فاخرة',
    sedan: 'سيدان',
    suv: 'دفع رباعي'
  }
};

export default function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [dbCars, setDbCars] = useState<any[]>(CARS);
  const [expenses, setExpenses] = useState<any[]>([]);
  const [isCarModalOpen, setIsCarModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<any>(null);
  const [carForm, setCarForm] = useState({ name: '', type: 'Economy', price: 0, image: '', specs: { seats: 5, doors: 4, transmission: 'Manual', fuel: 'Diesel' }});

  useEffect(() => {
    if (!isAuthenticated) return;
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const unsubscribeBookings = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() } as Booking));
      setBookings(data);
    }, (error) => console.error(error));

    const unsubscribeCars = onSnapshot(query(collection(db, 'cars')), (snapshot) => {
      const data = snapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() }));
      
      const mergedCars = CARS.map(defaultCar => {
        const dbCar = data.find(c => c.id === defaultCar.id);
        if (dbCar && (dbCar as any).isDeleted) return null;
        return dbCar ? dbCar : defaultCar;
      }).filter(Boolean) as any[];
      const newCars = data.filter(dbCar => !CARS.some(c => c.id === dbCar.id) && !(dbCar as any).isDeleted);
      
      setDbCars([...mergedCars, ...newCars]);
    });

    const unsubscribeExpenses = onSnapshot(query(collection(db, 'expenses'), orderBy('createdAt', 'desc')), (snapshot) => {
      const data = snapshot.docs.map(docSnap => ({ id: docSnap.id, ...docSnap.data() }));
      setExpenses(data);
    });

    return () => {
      unsubscribeBookings();
      unsubscribeCars();
      unsubscribeExpenses();
    };
  }, [isAuthenticated]);

  const updateStatus = async (booking: Booking, status: string) => {
    try {
      await updateDoc(doc(db, 'bookings', booking.id), { status });
      
      let phone = booking.phone.trim();
      // format phone number for whatsapp (e.g. from 06 to +2126)
      if (phone.startsWith('0')) {
         phone = '212' + phone.substring(1);
      } else if (phone.startsWith('+')) {
         phone = phone.substring(1);
      }

      let lang = 'fr'; // default French
      if (phone.startsWith('212')) {
        lang = 'ar'; // Moroccan => Arabic
      } else if (phone.startsWith('34')) {
        lang = 'es'; // Spain => Spanish
      } else if (!phone.startsWith('33') && !phone.startsWith('32') && !phone.startsWith('41')) {
        lang = 'en'; // Anything else except French-speaking countries => English
      }

      const dStart = new Date(booking.departure).toLocaleDateString('fr-FR');
      const dEnd = new Date(booking.returnDate).toLocaleDateString('fr-FR');

      // Build WhatsApp Message
      let message = '';
      if (status === 'confirmed') {
        if (lang === 'ar') {
          message = `مرحباً ${booking.name}،\nتم قبول حجزك للسيارة ${booking.carName} من ${dStart} إلى ${dEnd}.\nشكراً لثقتكم بنا.`;
        } else if (lang === 'en') {
          message = `Hello ${booking.name},\nYour booking for the vehicle ${booking.carName} from ${dStart} to ${dEnd} has been accepted.\nThank you for trusting us.`;
        } else if (lang === 'es') {
          message = `Hola ${booking.name},\nSu reserva para el vehículo ${booking.carName} del ${dStart} al ${dEnd} ha sido aceptada.\nGracias por confiar en nosotros.`;
        } else {
          message = `Bonjour ${booking.name},\nVotre réservation pour le véhicule ${booking.carName} du ${dStart} au ${dEnd} a été acceptée.\nMerci pour votre confiance.`;
        }
      } else if (status === 'cancelled') {
        if (lang === 'ar') {
          message = `مرحباً ${booking.name}،\nنأسف لإبلاغك بأنه تم رفض حجزك للسيارة ${booking.carName} من ${dStart} إلى ${dEnd}.\nشكراً لتفهمك.`;
        } else if (lang === 'en') {
          message = `Hello ${booking.name},\nWe are sorry to inform you that your booking for the vehicle ${booking.carName} from ${dStart} to ${dEnd} has been rejected.\nThank you for your understanding.`;
        } else if (lang === 'es') {
          message = `Hola ${booking.name},\nLamentamos informarle que su reserva para el vehículo ${booking.carName} del ${dStart} al ${dEnd} ha sido rechazada.\nGracias por su comprensión.`;
        } else {
          message = `Bonjour ${booking.name},\nNous sommes désolés de vous informer que votre réservation pour le véhicule ${booking.carName} du ${dStart} au ${dEnd} a été rejetée.\nMerci pour votre compréhension.`;
        }
      }
      
      // Send WhatsApp (or SMS) if status changed
      if (message) {
        const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(waUrl, '_blank');
      }

    } catch(err) {
      console.error(err);
    }
  };

  const deleteBooking = async (id: string) => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm(t.deleteBooking)) {
      try {
        await deleteDoc(doc(db, 'bookings', id));
      } catch(err) {
        console.error(err);
      }
    }
  };

  const deleteCar = async (id: string) => {
    // eslint-disable-next-line no-restricted-globals
    if (confirm(t.deleteCar)) {
      try {
        await setDoc(doc(db, 'cars', id), { isDeleted: true }, { merge: true });
      } catch(err) {
        console.error(err);
        alert("Une erreur s'est produite lors de la suppression.");
      }
    }
  };

  const [currentLang, setCurrentLang] = useState(localStorage.getItem('adminLang') || 'fr');
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS['fr'];

  const [adminSettingsForm, setAdminSettingsForm] = useState({ 
    password: '', 
    language: currentLang 
  });

  const handleSettingsSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminSettingsForm.password) {
      localStorage.setItem('adminPassword', adminSettingsForm.password);
    }
    localStorage.setItem('adminLang', adminSettingsForm.language);
    setCurrentLang(adminSettingsForm.language);
    const newTranslations = TRANSLATIONS[adminSettingsForm.language] || TRANSLATIONS['fr'];
    alert(newTranslations.successSave);
    setAdminSettingsForm(prev => ({ ...prev, password: '' }));
  };

  const tabs = [
    { id: 'bookings', label: t.bookings, icon: <CalendarClock size={20} /> },
    { id: 'contrats', label: t.myContracts, icon: <Receipt size={20} /> },
    { id: 'vehicules', label: t.myVehicles, icon: <CarIcon size={20} /> },
    { id: 'clients', label: t.clients, icon: <Users size={20} /> },
  ];

  const activeTabLabel = tabs.find(tObj => tObj.id === activeTab)?.label || (activeTab === 'settings' ? t.settings : '');
  
  const contracts = bookings.filter(b => b.status === 'confirmed');
  
  const clientsMap = new Map();
  bookings.forEach(b => {
    if (b.phone) {
      if (!clientsMap.has(b.phone)) {
        clientsMap.set(b.phone, { id: b.phone, name: b.name, phone: b.phone, rentals: 0, spent: 0 });
      }
      const c = clientsMap.get(b.phone);
      c.rentals += 1;
      if (b.status === 'confirmed') c.spent += b.price;
    }
  });
  const clients = Array.from(clientsMap.values());

  const handleCarSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!carForm.name || carForm.name.trim() === '') {
      alert("Veuillez entrer le nom du véhicule.");
      return;
    }
    if (!carForm.price || isNaN(carForm.price) || carForm.price <= 0) {
      alert("Veuillez entrer un prix valide supérieur à 0.");
      return;
    }
    if (!carForm.image || carForm.image.trim() === '') {
      alert("Veuillez entrer l'URL de l'image.");
      return;
    }

    try {
      if (editingCar) {
        await setDoc(doc(db, 'cars', editingCar.id), carForm, { merge: true });
      } else {
        await addDoc(collection(db, 'cars'), carForm);
      }
      setIsCarModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Une erreur s'est produite lors de la sauvegarde: " + (err as Error).message);
    }
  };

  const openCarModal = (car: any = null) => {
    if (car) {
      setEditingCar(car);
      setCarForm({ ...car });
    } else {
      setEditingCar(null);
      setCarForm({ name: '', type: 'Economy', price: 0, image: '', specs: { seats: 5, doors: 4, transmission: 'Manual', fuel: 'Diesel' }});
    }
    setIsCarModalOpen(true);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const storedPassword = localStorage.getItem('adminPassword') || 'Agder2024';
    if (username === 'admin' && password === storedPassword) {
      setIsAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center font-sans p-4 relative overflow-hidden" dir="ltr">
        <button onClick={onBack} className="absolute left-6 top-6 p-3 bg-white/5 rounded-2xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors z-20">
          <ArrowLeft size={24} />
        </button>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-accent/40 to-transparent" />
        <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.08) 0%, transparent 70%)' }} />
        
        <div className="w-full max-w-md relative z-10">
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-8 sm:p-12 rounded-[2.5rem] shadow-2xl">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-brand-accent rounded-[1.2rem] flex items-center justify-center shadow-[0_0_40px_rgba(255,107,0,0.4)] border border-white/20">
                <LayoutDashboard size={32} className="text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-black italic tracking-tighter text-center mb-2">Espace Admin</h2>
            <p className="text-zinc-500 text-sm font-medium text-center mb-10">Veuillez vous connecter pour continuer</p>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500 block mb-3 pl-4">Nom d'utilisateur</label>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-black italic outline-none focus:border-brand-accent focus:bg-white/10 transition-all text-sm" 
                  autoFocus
                />
              </div>
              <div>
                <label className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500 block mb-3 pl-4">Mot de passe</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-black italic outline-none focus:border-brand-accent focus:bg-white/10 transition-all text-sm tracking-widest" 
                />
              </div>
              
              {loginError && (
                <p className="text-red-500 text-xs font-bold text-center">Identifiants incorrects.</p>
              )}
              
              <button type="submit" className="w-full py-4 bg-brand-accent hover:bg-brand-accent/90 text-white font-black italic rounded-2xl text-sm uppercase tracking-[0.1em] transition-all shadow-[0_0_20px_rgba(255,107,0,0.3)] hover:shadow-[0_0_30px_rgba(255,107,0,0.5)] mt-4">
                Se Connecter
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row font-sans" dir="ltr">
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-zinc-900 border-b border-white/10 sticky top-0 z-50">
        <div className="flex items-center gap-3">
           <button onClick={onBack} className="p-2 bg-white/5 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors">
              <ArrowLeft size={20} />
           </button>
           <h1 className="font-black text-xl italic tracking-tight text-white flex items-center gap-2">
             <LayoutDashboard size={20} className="text-brand-accent" />
             Dashboard
           </h1>
        </div>
      </div>

      {/* Sidebar (Desktop) / Bottom Nav (Mobile) */}
      <div className="hidden md:flex flex-col w-64 lg:w-72 bg-zinc-950 border-r border-white/10 h-screen sticky top-0">
        <div className="p-8 border-b border-white/5">
          <div className="flex items-center gap-3 cursor-pointer" onClick={onBack}>
            <button className="w-10 h-10 bg-brand-accent rounded-[0.8rem] flex items-center justify-center text-white shadow-lg shadow-brand-accent/20">
               <ArrowLeft size={18} />
            </button>
            <div>
              <h1 className="font-black text-xl leading-tight uppercase italic tracking-tighter text-white">Agder</h1>
              <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-[0.2em] italic">{t.logout}</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          <div className="px-3 mb-2">
             <span className="text-xs font-black uppercase text-zinc-600 tracking-widest">{t.mainMenu}</span>
          </div>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-brand-accent text-white shadow-lg shadow-brand-accent/20' 
                  : 'text-zinc-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className={`${activeTab === tab.id ? 'opacity-100' : 'opacity-70'}`}>
                {tab.icon}
              </div>
              <span className="truncate">{tab.label}</span>
              {activeTab === tab.id && (
                <ChevronRight size={16} className="ml-auto opacity-50" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto flex justify-center">
           <button 
             onClick={() => setActiveTab('settings')}
             className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
               activeTab === 'settings' 
                 ? 'bg-brand-accent text-white shadow-[0_0_20px_rgba(255,107,0,0.3)]' 
                 : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
             }`}
           >
             <Settings size={20} />
           </button>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-zinc-950/90 backdrop-blur-xl border-t border-white/10 z-50 flex items-center justify-around px-2 py-3 pb-safe">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 p-2 min-w-[65px] transition-all rounded-xl ${
              activeTab === tab.id ? 'text-brand-accent' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
            }`}
          >
            <div className={`${activeTab === tab.id ? 'scale-110 mb-1' : ''} transition-transform`}>
              {React.cloneElement(tab.icon, { size: activeTab === tab.id ? 24 : 22 })}
            </div>
            <span className="text-[10px] font-bold text-center leading-tight truncate w-full">{tab.label}</span>
            {activeTab === tab.id && (
              <div className="w-1 h-1 rounded-full bg-brand-accent absolute bottom-1" />
            )}
          </button>
        ))}
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center gap-1 p-2 min-w-[65px] transition-all rounded-xl ${
            activeTab === 'settings' ? 'text-brand-accent' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
          }`}
        >
          <div className={`${activeTab === 'settings' ? 'scale-110 mb-1' : ''} transition-transform`}>
            <Settings size={activeTab === 'settings' ? 24 : 22} />
          </div>
          <span className="text-[10px] font-bold text-center leading-tight truncate w-full">⚙️</span>
          {activeTab === 'settings' && (
            <div className="w-1 h-1 rounded-full bg-brand-accent absolute bottom-1" />
          )}
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 h-[calc(100vh-64px)] md:h-screen overflow-y-auto pb-24 md:pb-0 bg-[#09090b]">
        <div className="p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
          
          <header className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
               <h2 className="text-2xl md:text-3xl font-black text-white italic tracking-tight capitalize">{activeTabLabel}</h2>
               <p className="text-zinc-500 text-sm mt-2">{t.overview}</p>
             </div>
             {activeTab === 'vehicules' && (
               <button onClick={() => openCarModal()} className="flex items-center justify-center gap-2 px-5 py-3 bg-brand-accent hover:bg-brand-accent/90 text-white font-black italic rounded-xl text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(255,107,0,0.3)]">
                 <Plus size={16} />
                 {t.addVehicle}
               </button>
             )}
          </header>

          <AnimatePresence mode="wait">
             <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
             >
                {activeTab === 'bookings' && (
                  <div className="space-y-4 md:space-y-6">
                    {bookings.length === 0 ? (
                      <div className="bg-white/[0.02] border border-white/5 rounded-[2rem] p-12 flex flex-col items-center justify-center text-center">
                         <CalendarClock size={64} className="text-zinc-700 mb-6" />
                         <h3 className="text-xl font-bold text-white mb-2">{t.noBookings}</h3>
                         <p className="text-zinc-500 max-w-sm">Les nouvelles demandes de réservation du site apparaîtront ici.</p>
                      </div>
                    ) : (
                      bookings.map((booking) => (
                        <div key={booking.id} className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden group hover:border-white/10 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
                           <div className="p-5 md:p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
                              
                              <div className="flex-1 space-y-4">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <div className="flex items-center gap-3 mb-1">
                                      <span className="text-2xl font-black text-white">{booking.carName}</span>
                                      <span className={`px-2.5 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg flex items-center gap-1.5 ${
                                        booking.status === 'confirmed' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 
                                        booking.status === 'cancelled' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 
                                        'bg-brand-accent/10 border border-brand-accent/20 text-brand-accent'
                                      }`}>
                                        {booking.status === 'confirmed' && <CheckCircle size={10} />}
                                        {booking.status === 'cancelled' && <XCircle size={10} />}
                                        {(!booking.status || booking.status === 'pending') && <Clock size={10} />}
                                        {booking.status || 'En attente'}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <div className="text-brand-accent font-bold italic text-lg">{booking.price} {booking.currency} <span className="text-zinc-500 text-sm">{t.perDay}</span></div>
                                      <span className="text-zinc-600 font-bold">•</span>
                                      <div className="text-white font-bold italic text-lg">
                                        Total: {(Math.ceil(Math.abs(new Date(booking.returnDate).getTime() - new Date(booking.departure).getTime()) / (1000 * 60 * 60 * 24)) || 1) * booking.price} {booking.currency}
                                        <span className="text-zinc-500 text-sm font-normal ml-1">
                                          ({Math.ceil(Math.abs(new Date(booking.returnDate).getTime() - new Date(booking.departure).getTime()) / (1000 * 60 * 60 * 24)) || 1} jours)
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="text-[10px] text-zinc-500 font-bold bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 uppercase tracking-wider">
                                     {new Date(booking.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute:'2-digit' })}
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-white/5">
                                   <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-zinc-400">
                                         <Users size={14} />
                                      </div>
                                      <div>
                                        <p className="text-[10px] uppercase text-zinc-500 font-bold">Client</p>
                                        <p className="text-sm font-semibold text-zinc-200">{booking.name}</p>
                                      </div>
                                   </div>
                                   <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-zinc-400">
                                         <Phone size={14} />
                                      </div>
                                      <div>
                                        <p className="text-[10px] uppercase text-zinc-500 font-bold">Téléphone</p>
                                        <a href={`tel:${booking.phone}`} className="text-sm font-semibold text-zinc-200 hover:text-brand-accent transition-colors">{booking.phone}</a>
                                      </div>
                                   </div>
                                   <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-zinc-400">
                                         <CalendarClock size={14} />
                                      </div>
                                      <div>
                                        <p className="text-[10px] uppercase text-zinc-500 font-bold">Départ</p>
                                        <p className="text-sm font-semibold text-zinc-200">{booking.departure}</p>
                                      </div>
                                   </div>
                                   <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-zinc-400">
                                         <CalendarClock size={14} />
                                      </div>
                                      <div>
                                        <p className="text-[10px] uppercase text-zinc-500 font-bold">Retour</p>
                                        <p className="text-sm font-semibold text-zinc-200">{booking.returnDate}</p>
                                      </div>
                                   </div>
                                </div>
                              </div>

                              <div className="flex lg:flex-col items-center gap-2 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/5 lg:border-l lg:pl-8">
                                 <button onClick={() => updateStatus(booking, 'confirmed')} className="flex-1 lg:w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black italic rounded-xl text-xs uppercase tracking-wider transition-colors">
                                   Accepter
                                 </button>
                                 <button onClick={() => updateStatus(booking, 'cancelled')} className="flex-1 lg:w-full py-2.5 px-4 bg-white/5 hover:bg-red-500/20 hover:text-red-400 text-zinc-300 font-black italic rounded-xl text-xs uppercase tracking-wider transition-all">
                                   Rejeter
                                 </button>
                                 <button onClick={() => deleteBooking(booking.id)} className="flex-none lg:w-full p-2.5 flex justify-center bg-white/5 hover:bg-red-500/20 text-zinc-500 hover:text-red-500 rounded-xl transition-all" title="Supprimer">
                                   <Trash2 size={16} />
                                 </button>
                              </div>
                           </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === 'vehicules' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {dbCars.map(car => (
                      <div key={car.id} className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-[2rem] overflow-hidden group hover:border-white/10 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex flex-col relative">
                        <div className="absolute top-4 left-4 flex gap-2 z-20">
                          <button onClick={() => openCarModal(car)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur-sm hover:bg-brand-accent transition-colors" title="Modifier">
                            <Edit2 size={14} />
                          </button>
                          <button onClick={() => deleteCar(car.id)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/10 text-white backdrop-blur-sm hover:bg-red-500 transition-colors" title="Supprimer">
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="h-48 bg-white/5 relative flex items-center justify-center p-6 overflow-hidden">
                          <img src={car.image} alt={car.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 relative z-10" />
                          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent z-0" />
                          <div className="absolute top-4 right-4 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 z-20">
                             <Check size={12} />
                             {t.available}
                          </div>
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                           <div className="flex justify-between items-start mb-4">
                             <div>
                               <h3 className="text-xl font-black text-white italic">{car.name}</h3>
                               <p className="text-sm text-zinc-500 font-bold">{t[car.type?.toLowerCase()] || car.type}</p>
                             </div>
                             <div className="text-right">
                               <p className="text-brand-accent font-black text-lg italic">{car.price} {t.dh}</p>
                               <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{t.perDay}</p>
                             </div>
                           </div>
                           <div className="grid grid-cols-2 gap-3 mt-auto pt-4 border-t border-white/5">
                              <div className="flex items-center gap-2 text-zinc-400">
                                <Fuel size={14} className="text-brand-accent/70" />
                                <span className="text-xs font-bold">{t[car.specs.fuel?.toLowerCase()] || car.specs.fuel}</span>
                              </div>
                              <div className="flex items-center gap-2 text-zinc-400">
                                <Key size={14} className="text-brand-accent/70" />
                                <span className="text-xs font-bold">{t[car.specs.transmission?.toLowerCase()] || car.specs.transmission}</span>
                              </div>
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'contrats' && (
                  <div className="space-y-4">
                    {contracts.map(contract => (
                      <div key={contract.id} className="bg-zinc-900/50 border border-white/5 rounded-[1.5rem] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-white/10 transition-all">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-zinc-400">
                             <FileText size={20} />
                           </div>
                           <div>
                             <h4 className="text-white font-black">{contract.id.slice(0,8).toUpperCase()} <span className="text-zinc-500 font-medium text-sm ml-2">({contract.departure} - {contract.returnDate})</span></h4>
                             <p className="text-zinc-400 text-sm">{contract.name} <span className="mx-2">•</span> <span className="text-brand-accent font-bold">{contract.carName}</span></p>
                           </div>
                        </div>
                        <div className="flex items-center gap-6">
                           <div className="text-right">
                              <p className="text-zinc-500 text-xs font-bold">{contract.price} {contract.currency} / j</p>
                              <p className="text-white font-black italic text-lg">Total: {(Math.ceil(Math.abs(new Date(contract.returnDate).getTime() - new Date(contract.departure).getTime()) / (1000 * 60 * 60 * 24)) || 1) * contract.price} {contract.currency}</p>
                           </div>
                           <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg border bg-emerald-500/10 text-emerald-500 border-emerald-500/20`}>
                             Actif
                           </span>
                        </div>
                      </div>
                    ))}
                    {contracts.length === 0 && <p className="text-zinc-500 text-center py-10">{t.noContracts}</p>}
                  </div>
                )}

                {activeTab === 'clients' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {clients.map(client => (
                      <div key={client.id} className="bg-zinc-900/50 border border-white/5 rounded-[1.5rem] p-6 hover:border-white/10 transition-all">
                        <div className="flex items-start justify-between mb-4">
                           <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-full bg-brand-accent flex items-center justify-center text-white font-black text-xl italic uppercase">
                                {client.name.charAt(0)}
                              </div>
                              <div>
                                <h4 className="text-white font-black text-lg">{client.name}</h4>
                                <p className="text-zinc-400 text-sm flex items-center gap-1"><Phone size={12} /> {client.phone}</p>
                              </div>
                           </div>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-white/5">
                           <div>
                             <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Réservations</p>
                             <p className="text-white font-black">{client.rentals}</p>
                           </div>
                           <div className="text-right">
                             <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Total Dépensé</p>
                             <p className="text-emerald-500 font-black italic">{client.spent} {t.dh}</p>
                           </div>
                        </div>
                      </div>
                    ))}
                    {clients.length === 0 && <p className="text-zinc-500 text-center py-10 w-full col-span-2">{t.noClients}</p>}
                  </div>
                )}

                {activeTab === 'settings' && (
                  <div className="max-w-2xl bg-zinc-900/50 border border-white/5 rounded-[2rem] p-6 md:p-8">
                    <form onSubmit={handleSettingsSave} className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500 block">{t.dashboardLang}</label>
                        <select 
                          value={adminSettingsForm.language} 
                          onChange={(e) => setAdminSettingsForm({...adminSettingsForm, language: e.target.value})} 
                          className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-accent transition-colors"
                        >
                          <option value="fr">Français</option>
                          <option value="ar">العربية</option>
                          <option value="en">English</option>
                        </select>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500 block">{t.newPassword}</label>
                        <input 
                          type="password" 
                          placeholder="**********"
                          value={adminSettingsForm.password} 
                          onChange={(e) => setAdminSettingsForm({...adminSettingsForm, password: e.target.value})} 
                          className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-accent transition-colors tracking-widest" 
                        />
                      </div>

                      <div className="pt-4 border-t border-white/5">
                        <button type="submit" className="px-6 py-3 bg-brand-accent hover:bg-brand-accent/90 text-white font-black italic rounded-xl text-sm uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(255,107,0,0.3)]">
                          {t.saveSettings}
                        </button>
                      </div>
                    </form>
                  </div>
                )}
             </motion.div>
          </AnimatePresence>

        </div>
      </main>

      {/* Car Modal */}
      <AnimatePresence>
        {isCarModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-2xl bg-zinc-900 border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl"
              dir="ltr"
            >
              <div className="p-6 md:p-8 flex items-center justify-between border-b border-white/5 bg-white/5">
                <h3 className="text-xl font-black text-white italic">
                  {editingCar ? t.editVehicle : t.addVehicleModal}
                </h3>
                <button onClick={() => setIsCarModalOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors">
                  <XCircle size={20} />
                </button>
              </div>
              
              <form onSubmit={handleCarSave} className="p-6 md:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">{t.vehicleName}</label>
                    <input type="text" value={carForm.name} onChange={(e) => setCarForm({...carForm, name: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-accent transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">{t.category}</label>
                    <select value={carForm.type} onChange={(e) => setCarForm({...carForm, type: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-accent transition-colors">
                      <option value="Economy">Economy</option>
                      <option value="Family">Family</option>
                      <option value="Luxury">Luxury</option>
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">{t.pricePerDay}</label>
                    <input type="number" value={carForm.price} onChange={(e) => setCarForm({...carForm, price: Number(e.target.value)})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-accent transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">{t.imageUrl}</label>
                    <input type="text" value={carForm.image} onChange={(e) => setCarForm({...carForm, image: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-brand-accent transition-colors" />
                  </div>
                </div>

                <div className="border-t border-white/5 pt-6">
                  <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-widest">{t.specifications}</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-zinc-500">{t.seats}</label>
                      <input type="number" value={carForm.specs.seats} onChange={(e) => setCarForm({...carForm, specs: {...carForm.specs, seats: Number(e.target.value)}})} className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-white" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-zinc-500">{t.doors}</label>
                      <input type="number" value={carForm.specs.doors} onChange={(e) => setCarForm({...carForm, specs: {...carForm.specs, doors: Number(e.target.value)}})} className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-white" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-zinc-500">{t.transmission}</label>
                      <select value={carForm.specs.transmission} onChange={(e) => setCarForm({...carForm, specs: {...carForm.specs, transmission: e.target.value}})} className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-white">
                        <option value="Manual">{t.manual || 'Manuel'}</option>
                        <option value="Automatic">{t.automatic || 'Auto'}</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase text-zinc-500">{t.fuel}</label>
                      <select value={carForm.specs.fuel} onChange={(e) => setCarForm({...carForm, specs: {...carForm.specs, fuel: e.target.value}})} className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-white">
                        <option value="Diesel">{t.diesel || 'Diesel'}</option>
                        <option value="Petrol">{t.petrol || 'Essence'}</option>
                        <option value="Electric">{t.electric || 'Électrique'}</option>
                        <option value="Hybrid">{t.hybrid || 'Hybride'}</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setIsCarModalOpen(false)} className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-white font-black italic rounded-xl text-xs uppercase tracking-wider transition-all">
                    {t.cancel}
                  </button>
                  <button type="submit" className="flex-1 py-4 bg-brand-accent hover:bg-brand-accent/90 text-white font-black italic rounded-xl text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(255,107,0,0.3)]">
                    {t.save}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
