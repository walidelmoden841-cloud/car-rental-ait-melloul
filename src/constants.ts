import { Car, ValueProp as CarValueProp } from "./types";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TranslationSet {
  common: {
    loading: string;
    cars: string;
    perDay: string;
    viewAll: string;
    back: string;
    seats: string;
    doors: string;
  };
  nav: {
    fleet: string;
    features: string;
    howItWorks: string;
    faq: string;
    contact: string;
    bookNow: string;
  };
  hero: {
    main: string;
    accent: string;
    subtitle: string;
    search: string;
    pickup: string;
    departure: string;
    return: string;
    placeholder: string;
    subtitleTop: string;
    premiumService: string;
  };
  stats: {
    fleet: string;
    clients: string;
    explore: string;
  };
  fleet: {
    title: string;
    accent: string;
    subtitle: string;
    desc: string;
    filters: string;
    all: string;
    luxury: string;
    economy: string;
    family: string;
    sedan: string;
    suv: string;
    priceMax: string;
    transmission: string;
    auto: string;
    manual: string;
    sortBy: string;
    featured: string;
    priceLow: string;
    priceHigh: string;
    book: string;
    pickupDate: string;
    returnDate: string;
  };
  contact: {
    title: string;
    desc: string;
    phone: { title: string; desc: string };
    email: { title: string; desc: string };
    address: { title: string; desc: string; text: string };
    social: { title: string; desc: string; follow: string };
  };
  services: {
    title: string;
    airport: { title: string; desc: string };
    insurance: { title: string; desc: string };
    support: { title: string; desc: string };
    newFleet: { title: string; desc: string };
  };
  faqSection: {
    title: string;
    items: FAQItem[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: {
      name: string;
      role: string;
      text: string;
      rating: number;
    }[];
  };
  booking: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      phone: string;
      submit: string;
      success: string;
    };
  };
  footer: {
    about: string;
    links: { title: string; items: { label: string; href: string }[] }[];
    copyright: string;
  };
}

export const TRANSLATIONS: Record<string, TranslationSet> = {
  ar: {
    common: {
      loading: "يتم تشغيل المحرك...",
      cars: "سيارة",
      perDay: "يوم",
      viewAll: "عرض جميع السيارات",
      back: "الرجوع",
      seats: "مقاعد",
      doors: "أبواب",
    },
    nav: {
      fleet: "أسطولنا",
      features: "المميزات",
      howItWorks: "آلية العمل",
      faq: "الأسئلة الشائعة",
      contact: "اتصل بنا",
      bookNow: "احجز الآن",
    },
    hero: {
      main: "اختبر القيادة",
      accent: "الاستثنائية",
      subtitle: "استمتع بتجربة قيادة فاخرة مع أفضل السيارات الرياضية والفارهة",
      search: "ابحث الآن",
      pickup: "موقع الاستلام",
      departure: "تاريخ الاستلام",
      return: "تاريخ العودة",
      placeholder: "مطار أكادير، وسط المدينة...",
      subtitleTop: "تأجير سيارات · أكادير",
      premiumService: "أسطول فاخر · خدمة كونسيرج 24/7",
    },
    stats: {
      fleet: "سيارة فاخرة",
      clients: "عميل راضٍ",
      explore: "استكشف الأسطول",
    },
    fleet: {
      title: "أسطولنا الفاخر",
      accent: "الاستثنائي",
      subtitle:
        "اكتشف مجموعتنا المختارة بعناية من أفضل السيارات الفاخرة والرياضية",
      desc: "تجربة قيادة لا مثيل لها مع خدماتنا المتميزة",
      filters: "الفلاتر",
      all: "الكل",
      luxury: "فاخرة",
      economy: "اقتصادية",
      family: "عائلية",
      sedan: "سيدان",
      suv: "دفع رباعي",
      priceMax: "السعر الأقصى",
      transmission: "ناقل الحركة",
      auto: "أوتوماتيك",
      manual: "يدوية",
      sortBy: "الترتيب حسب",
      featured: "المميزة",
      priceLow: "السعر: من الأقل للأعلى",
      priceHigh: "السعر: من الأعلى للأقل",
      book: "احجز الآن",
      pickupDate: "موعد التسليم (Pick-up)",
      returnDate: "موعد الإرجاع (Return)",
    },
    contact: {
      title: "تواصل معنا",
      desc: "نحن هنا لمساعدتك في اختيار السيارة المثالية وتقديم خدمة استثنائية",
      phone: { title: "الهاتف", desc: "تواصل معنا مباشرة للحجز والاستفسارات" },
      email: {
        title: "البريد الإلكتروني",
        desc: "أرسل لنا استفسارك وسنرد عليك في أقرب وقت",
      },
      address: {
        title: "العنوان",
        desc: "زورونا في مقرنا الرئيسي في قلب المدينة",
        text: "أكادير، المغرب",
      },
      social: {
        title: "تابعنا",
        desc: "تابع أحدث العروض والسيارات الجديدة",
        follow: "تابع الأسطورة",
      },
    },
    services: {
      title: "معايير Ait Melloul Car",
      airport: {
        title: "توصيل مجاني للمطار",
        desc: "نقوم بتوصيل سيارتك مباشرة إلى مطار أكادير المسيرة دون أي تكلفة إضافية.",
      },
      insurance: {
        title: "تأمين شامل",
        desc: "قد براحة بال تامة مع تغطية تأمينية كاملة متضمنة في جميع خدماتنا.",
      },
      support: {
        title: "دعم العملاء 24/7",
        desc: "فريقنا متاح على مدار الساعة لمساعدتك في أي مكان في المغرب.",
      },
      newFleet: {
        title: "طرازات أسطول حديثة",
        desc: "سياراتنا هي أحدث الموديلات (2025+) مما يضمن الموثوقية والراحة.",
      },
    },
    faqSection: {
      title: "الأسئلة الشائعة",
      items: [
        {
          question: "ما هي الوثائق المطلوبة لاستئجار سيارة؟",
          answer:
            "نحتاج إلى نسخة من رخصة القيادة سارية المفعول، وجواز السفر أو بطاقة التعريف الوطنية، بالإضافة إلى ضمان (شيك أو مبلغ نقدي).",
        },
        {
          question: "هل يمكنني استلام السيارة في المطار؟",
          answer:
            "نعم، نحن نقدم خدمة التوصيل المجانية إلى مطار أكادير المسيرة وفنادق المدينة.",
        },
        {
          question: "ما هي سياسة الوقود لديكم؟",
          answer:
            'نعتمد سياسة "نفس الكمية"، حيث يجب إرجاع السيارة بنفس مستوى الوقود الذي تم استلامها به.',
        },
        {
          question: "هل التأمين مشمول في السعر؟",
          answer:
            "نعم، جميع أسعارنا تشمل التأمين الشامل لضمان راحة بالك أثناء القيادة.",
        },
      ],
    },
    testimonials: {
      title: "ماذا يقول عملاؤنا",
      subtitle: "نحن نفخر بتقديم خدمة استثنائية لشركائنا في الطريق",
      items: [
        {
          name: "محمد العلوي",
          role: "رجل أعمال",
          text: "خدمة احترافية جداً والسيارات في حالة ممتازة. الاستلام في المطار كان سريعاً جداً.",
          rating: 5,
        },
        {
          name: "ياسين بناني",
          role: "سائح",
          text: "أفضل وكالة تأجير سيارات في أكادير. تعامل راقي وأسعار منافسة.",
          rating: 5,
        },
        {
          name: "سارة إدريسي",
          role: "مصورة",
          text: "السيارة كانت نظيفة وجديدة تماماً. شكراً لفريق العمل على حسن الاستقبال.",
          rating: 5,
        },
      ],
    },
    booking: {
      title: "تأكيد الحجز",
      subtitle: "أدخل معلوماتك وسيتواصل معك فريقنا لتأكيد طلبك",
      form: {
        name: "الاسم الكامل",
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف (واتساب)",
        submit: "إرسال الطلب",
        success: "تم إرسال طلبك بنجاح! سنتواصل معك قريباً.",
      },
    },
    footer: {
      about:
        "Ait Melloul Car هي الوجهة الأولى لتأجير السيارات الفاخرة والاقتصادية في أكادير. نحن نلتزم بالجودة والموثوقية.",
      links: [
        {
          title: "روابط سريعة",
          items: [
            { label: "الرئيسية", href: "#" },
            { label: "الأسطول", href: "#fleet" },
            { label: "الخدمات", href: "#services" },
          ],
        },
        {
          title: "الدعم",
          items: [
            { label: "الأسئلة الشائعة", href: "#faq" },
            { label: "اتصل بنا", href: "#contact" },
          ],
        },
      ],
      copyright: "© 2026 Ait Melloul Car. جميع الحقوق محفوظة.",
    },
  },
  en: {
    common: {
      loading: "Starting engine...",
      cars: "CARS",
      perDay: "day",
      viewAll: "View all cars",
      back: "Back",
      seats: "Seats",
      doors: "Doors",
    },
    nav: {
      fleet: "OUR FLEET",
      features: "FEATURES",
      howItWorks: "HOW IT WORKS",
      faq: "FAQ",
      contact: "CONTACT",
      bookNow: "BOOK NOW",
    },
    hero: {
      main: "EXPERIENCE THE DRIVE",
      accent: "EXCEPTIONAL",
      subtitle:
        "Enjoy a luxury driving experience with the best sports and luxury cars",
      search: "SEARCH",
      pickup: "Pick-up Location",
      departure: "Departure Date",
      return: "Return Date",
      placeholder: "Agadir Airport, City Center...",
      subtitleTop: "Car Rental · Agadir",
      premiumService: "Luxury Fleet · 24/7 Concierge",
    },
    stats: {
      fleet: "LUXURY CARS",
      clients: "HAPPY CLIENTS",
      explore: "EXPLORE FLEET",
    },
    fleet: {
      title: "OUR LUXURY",
      accent: "FLEET",
      subtitle:
        "Explore our curated collection of high-performance vehicles and luxury cruisers",
      desc: "Discover our carefully selected collection of the finest luxury and sports cars",
      filters: "FILTERS",
      all: "ALL",
      luxury: "LUXURY",
      economy: "ECONOMY",
      family: "FAMILY",
      sedan: "SEDAN",
      suv: "SUV",
      priceMax: "MAX PRICE",
      transmission: "TRANSMISSION",
      auto: "AUTO",
      manual: "MANUAL",
      sortBy: "SORT BY",
      featured: "FEATURED",
      priceLow: "Price: Low to High",
      priceHigh: "Price: High to Low",
      book: "BOOK NOW",
      pickupDate: "Pick-up Date",
      returnDate: "Return Date",
    },
    contact: {
      title: "CONTACT US",
      desc: "We are here to help you choose the perfect car and provide exceptional service",
      phone: {
        title: "Phone",
        desc: "Contact us directly for booking and inquiries",
      },
      email: {
        title: "Email",
        desc: "Send us your inquiry and we will respond as soon as possible",
      },
      address: {
        title: "Address",
        desc: "Visit us at our main headquarters in the heart of the city",
        text: "Agadir, Morocco",
      },
      social: {
        title: "Follow Us",
        desc: "Follow the latest offers and new cars",
        follow: "FOLLOW THE LEGEND",
      },
    },
    services: {
      title: "THE Ait Melloul Car STANDARD",
      airport: {
        title: "Free Airport Delivery",
        desc: "We deliver your car directly to Agadir Al Massira Airport at no extra cost.",
      },
      insurance: {
        title: "Comprehensive Insurance",
        desc: "Drive with peace of mind with our full insurance coverage included.",
      },
      support: {
        title: "24/7 Customer Support",
        desc: "Our team is available round the clock to assist you anywhere in Morocco.",
      },
      newFleet: {
        title: "New Fleet Models",
        desc: "Our vehicles are latest models (2025+) ensuring reliability and comfort.",
      },
    },
    faqSection: {
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What documents are required to rent a car?",
          answer:
            "We need a copy of a valid driver's license, passport or national ID, and a security deposit.",
        },
        {
          question: "Can I pick up the car at the airport?",
          answer:
            "Yes, we provide free delivery to Agadir Al Massira Airport and city hotels.",
        },
        {
          question: "What is your fuel policy?",
          answer:
            'We use a "same-to-same" policy, where the car should be returned with the same fuel level as received.',
        },
        {
          question: "Is insurance included in the price?",
          answer:
            "Yes, all our rates include comprehensive insurance for your peace of mind.",
        },
      ],
    },
    testimonials: {
      title: "What Our Clients Say",
      subtitle:
        "We take pride in providing exceptional service to our partners on the road",
      items: [
        {
          name: "Mohamed Alawi",
          role: "Business Owner",
          text: "Very professional service and cars in excellent condition. Airport pickup was very fast.",
          rating: 5,
        },
        {
          name: "Yassine Bennani",
          role: "Tourist",
          text: "Best car rental agency in Agadir. Great treatment and competitive prices.",
          rating: 5,
        },
        {
          name: "Sara Idrissi",
          role: "Photographer",
          text: "The car was clean and completely new. Thanks to the team for the warm welcome.",
          rating: 5,
        },
      ],
    },
    booking: {
      title: "Booking Confirmation",
      subtitle:
        "Enter your info and our team will contact you to confirm your request",
      form: {
        name: "Full Name",
        email: "Email Address",
        phone: "Phone Number (WhatsApp)",
        submit: "Send Request",
        success:
          "Your request has been sent successfully! We will contact you soon.",
      },
    },
    footer: {
      about:
        "Ait Melloul Car is the premier destination for luxury and economy car rentals in Agadir. We are committed to quality and reliability.",
      links: [
        {
          title: "Quick Links",
          items: [
            { label: "Home", href: "#" },
            { label: "Fleet", href: "#fleet" },
            { label: "Services", href: "#services" },
          ],
        },
        {
          title: "Support",
          items: [
            { label: "FAQ", href: "#faq" },
            { label: "Contact", href: "#contact" },
          ],
        },
      ],
      copyright: "© 2026 Ait Melloul Car. All rights reserved.",
    },
  },
  fr: {
    common: {
      loading: "Démarrage du moteur...",
      cars: "VOITURES",
      perDay: "jour",
      viewAll: "Voir toutes les voitures",
      back: "Retour",
      seats: "Places",
      doors: "Portes",
    },
    nav: {
      fleet: "NOTRE FLOTTE",
      features: "AVANTAGES",
      howItWorks: "COMMENT ÇA MARCHE",
      faq: "FAQ",
      contact: "CONTACT",
      bookNow: "RÉSERVER MAINTENANT",
    },
    hero: {
      main: "DÉCOUVREZ LA CONDUITE",
      accent: "EXCEPTIONNELLE",
      subtitle:
        "Profitez d'une expérience de conduite de luxe avec les meilleures voitures sportives et luxueuses",
      search: "RECHERCHER",
      pickup: "Lieu de prise en charge",
      departure: "Date de départ",
      return: "Date de retour",
      placeholder: "Aéroport d'Agadir, Centre-ville...",
      subtitleTop: "Location de Voitures · Agadir",
      premiumService: "Flotte de Luxe · Conciergerie 24/7",
    },
    stats: {
      fleet: "VOITURES DE LUXE",
      clients: "CLIENTS SATISFAITS",
      explore: "EXPLORER LA FLOTTE",
    },
    fleet: {
      title: "NOTRE FLOTTE",
      accent: "DE LUXE",
      subtitle:
        "Explorez notre collection de véhicules haute performance et de voitures de luxe",
      desc: "Découvrez notre sélection soigneusement choisie des meilleures voitures de luxe et sportives",
      filters: "FILTRES",
      all: "TOUT",
      luxury: "LUXE",
      economy: "ÉCONOMIE",
      family: "FAMILLE",
      sedan: "BERLINE",
      suv: "SUV",
      priceMax: "PRIX MAX",
      transmission: "TRANSMISSION",
      auto: "AUTO",
      manual: "MANUELLE",
      sortBy: "TRIER PAR",
      featured: "MIS EN AVANT",
      priceLow: "Prix: Croissant",
      priceHigh: "Prix: Décroissant",
      book: "RÉSERVER MAINTENANT",
      pickupDate: "Date de prise en charge",
      returnDate: "Date de retour",
    },
    contact: {
      title: "CONTACTEZ-NOUS",
      desc: "Nous sommes là pour vous aider à choisir la voiture parfaite et offrir un service exceptionnel",
      phone: {
        title: "Téléphone",
        desc: "Contactez-nous directement pour la réservation et les demandes",
      },
      email: {
        title: "Email",
        desc: "Envoyez-nous votre demande et nous vous répondrons dans les plus brefs délais",
      },
      address: {
        title: "Adresse",
        desc: "Visitez-nous dans notre siège principal au cœur de la ville",
        text: "Agadir, Maroc",
      },
      social: {
        title: "Suivez-nous",
        desc: "Suivez les dernières offres et les nouvelles voitures",
        follow: "SUIVRE LA LÉGENDE",
      },
    },
    services: {
      title: "LE STANDARD Ait Melloul Car",
      airport: {
        title: "Livraison Aéroport Gratuite",
        desc: "Nous livrons votre voiture directement à l'aéroport d'Agadir Al Massira sans frais.",
      },
      insurance: {
        title: "Assurance Complète",
        desc: "Conduisez en toute sérénité avec notre couverture d'assurance complète incluse.",
      },
      support: {
        title: "Support Client 24/7",
        desc: "Notre équipe est disponible 24h/24 pour vous assister partout au Maroc.",
      },
      newFleet: {
        title: "Flotte de Nouveaux Modèles",
        desc: "Nos véhicules sont les derniers modèles (2025+) garantissant fiabilité et confort.",
      },
    },
    faqSection: {
      title: "Questions Fréquemment Posées",
      items: [
        {
          question: "Quels documents sont requis pour louer une voiture ?",
          answer:
            "Nous avons besoin d'une copie d'un permis de conduire valide, d'un passeport ou d'une carte d'identité nationale, et d'un dépôt de garantie.",
        },
        {
          question: "Puis-je récupérer la voiture à l'aéroport ?",
          answer:
            "Oui, nous proposons la livraison gratuite à l'aéroport d'Agadir Al Massira et aux hôtels de la ville.",
        },
        {
          question: "Quelle est votre politique de carburant ?",
          answer:
            'Nous utilisons la politique "même niveau", où la voiture doit être rendue avec le même niveau de carburant qu\'à la réception.',
        },
        {
          question: "L'assurance est-elle incluse dans le prix ?",
          answer:
            "Oui, tous nos tarifs incluent une assurance tous risques pour votre tranquillité d'esprit.",
        },
      ],
    },
    testimonials: {
      title: "Ce Que Disent Nos Clients",
      subtitle:
        "Nous sommes fiers d'offrir un service exceptionnel à nos partenaires sur la route",
      items: [
        {
          name: "Mohamed Alawi",
          role: "Chef d'entreprise",
          text: "Service très professionnel et voitures en excellent état. La prise en charge à l'aéroport a été très rapide.",
          rating: 5,
        },
        {
          name: "Yassine Bennani",
          role: "Touriste",
          text: "Meilleure agence de location de voitures à Agadir. Grand traitement et prix compétitifs.",
          rating: 5,
        },
        {
          name: "Sara Idrissi",
          role: "Photographe",
          text: "La voiture était propre et complètement neuve. Merci à l'équipe pour l'accueil chaleureux.",
          rating: 5,
        },
      ],
    },
    booking: {
      title: "Confirmation de Réservation",
      subtitle:
        "Entrez vos informations et notre équipe vous contactera pour confirmer votre demande",
      form: {
        name: "Nom Complet",
        email: "Adresse Email",
        phone: "Numéro de Téléphone (WhatsApp)",
        submit: "Envoyer la Demande",
        success:
          "Votre demande a été envoyée avec succès ! Nous vous contacterons bientôt.",
      },
    },
    footer: {
      about:
        "Ait Melloul Car est la destination de choix pour la location de voitures de luxe et économiques à Agadir. Nous nous engageons sur la qualité et la fiabilité.",
      links: [
        {
          title: "Liens Rapides",
          items: [
            { label: "Accueil", href: "#" },
            { label: "Flotte", href: "#fleet" },
            { label: "Services", href: "#services" },
          ],
        },
        {
          title: "Support",
          items: [
            { label: "FAQ", href: "#faq" },
            { label: "Contact", href: "#contact" },
          ],
        },
      ],
      copyright: "© 2026 Ait Melloul Car. Tous droits réservés.",
    },
  },
};

export const VALUE_PROPS: CarValueProp[] = [
  { key: "airport", iconName: "Plane" },
  { key: "insurance", iconName: "ShieldCheck" },
  { key: "support", iconName: "Headphones" },
  { key: "newFleet", iconName: "CarFront" },
];

export const CARS: Car[] = [
  {
    id: "suv-1",
    name: "Volkswagen T-Roc",
    type: "SUV",
    price: 400,
    image:
      "https://v3.moteur.ma/storage/media/images/models/nouvelle-t-roc-947.png",
    specs: {
      fuel: "Diesel",
      transmission: "Automatic",
      doors: 5,
      passengers: 5,
    },
  },
  {
    id: "eco-3",
    name: "Renault Clio 5",
    type: "Economy",
    price: 300,
    image:
      "https://aga33car.com/assets/renault-clio5-2025-zZa9wfRX.png",
    specs: {
      fuel: "Diesel",
      transmission: "Manual",
      doors: 5,
      passengers: 5,
    },
  },
  {
    id: "sed-1",
    name: "Hyundai Accent",
    type: "Sedan",
    price: 350,
    image:
      "https://aga33car.com/assets/hyundai-accent-manual-2025-DFepbqPm.png",
    specs: {
      fuel: "Gasoline",
      transmission: "Automatic",
      doors: 4,
      passengers: 5,
    },
  },
  {
    id: "suv-2",
    name: "Hyundai Creta",
    type: "SUV",
    price: 450,
    image:
      "https://imgd.aeplcdn.com/664x374/n/cw/ec/106815/creta-exterior-right-front-three-quarter-6.png?isig=0&q=80",
    specs: {
      fuel: "Gasoline",
      transmission: "Automatic",
      doors: 5,
      passengers: 5,
    },
  },
  {
    id: "eco-4",
    name: "Fiat Fiorino",
    type: "Economy",
    price: 250,
    image:
      "https://kifalstorage.s3.amazonaws.com/new/img/fiat/fiorino/principal.png",
    specs: {
      fuel: "Diesel",
      transmission: "Manual",
      doors: 4,
      passengers: 2,
    },
  },
  {
    id: "fam-3",
    name: "Dacia Lodgy Stepway",
    type: "Family",
    price: 350,
    image:
      "https://www.leguideauto.ma/contents/cars/pictures/2021/12/large/0CKQUyUfZxA3Q6VOPrW8TuKMFLjI9eEr2G8oa1sm.webp",
    specs: {
      fuel: "Diesel",
      transmission: "Manual",
      doors: 5,
      passengers: 7,
    },
  },
  {
    id: "eco-1",
    name: "Dacia Logan",
    type: "Economy",
    price: 250,
    image:
      "https://aga33car.com/assets/dacia-logan-2025-B9fKr2W-.png",
    specs: {
      fuel: "Diesel",
      transmission: "Manual",
      doors: 4,
      passengers: 5,
    },
  },
  {
    id: "eco-5",
    name: "Dacia Sandero",
    type: "Economy",
    price: 250,
    image:
      "https://aga33car.com/assets/dacia-sandero-2025-DdJPp5zH.png",
    specs: {
      fuel: "Gasoline",
      transmission: "Manual",
      doors: 5,
      passengers: 5,
    },
  },
  {
    id: "eco-6",
    name: "Peugeot 208",
    type: "Economy",
    price: 300,
    image:
      "https://aga33car.com/assets/peugeot-208-2025-DFjSgo9r.jpg",
    specs: {
      fuel: "Diesel",
      transmission: "Manual",
      doors: 5,
      passengers: 5,
    },
  },
  {
    id: "suv-3",
    name: "Kia Sportage",
    type: "SUV",
    price: 500,
    image:
      "https://www.kia.com/content/dam/kwcms/kme/global/en/assets/vehicles/sportage/my26/discover/kia-sportage-hev-gtl-my26-1920x1080.png",
    specs: {
      fuel: "Diesel",
      transmission: "Automatic",
      doors: 5,
      passengers: 5,
    },
  },
  {
    id: "eco-7",
    name: "Hyundai i20",
    type: "Economy",
    price: 280,
    image:
      "https://medias24.com/content/uploads/2022/04/26/2.-Hyundai-i20.png",
    specs: {
      fuel: "Gasoline",
      transmission: "Automatic",
      doors: 5,
      passengers: 5,
    },
  },
  {
    id: "fam-2",
    name: "Hyundai Tucson",
    type: "SUV",
    price: 600,
    image:
      "https://aga33car.com/assets/hyundai-tucson-2025-DbP_6JAO.png",
    specs: {
      fuel: "Diesel",
      transmission: "Automatic",
      doors: 5,
      passengers: 5,
    },
  },
  {
    id: "eco-8",
    name: "Dacia Stepway",
    type: "Economy",
    price: 300,
    image:
      "https://www.dacia.m-automotiv.ma/storage/modeles/July2024/S8pCSaoJTuUO1TAt6URe.webp",
    specs: {
      fuel: "Gasoline",
      transmission: "Automatic",
      doors: 5,
      passengers: 5,
    },
  },
];
