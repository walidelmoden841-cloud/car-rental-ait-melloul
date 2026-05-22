export type Language = 'ar' | 'en' | 'fr';
export type Currency = 'DH' | 'USD' | 'EUR';

export interface Car {
  id: string;
  name: string;
  type: 'Economy' | 'Family' | 'Luxury' | 'Sedan' | 'SUV';
  price: number;
  image: string;
  specs: {
    fuel: 'Diesel' | 'Gasoline';
    transmission: 'Manual' | 'Automatic';
    doors: number;
    passengers: number;
  };
}

export interface ValueProp {
  key: any; // Allow any key from TranslationSet services
  iconName: string;
}
