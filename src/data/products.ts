import downLight from '../assets/images/Down Light.webp';
import panelLight from '../assets/images/Ice Panel Light.webp';
import cobLight from '../assets/images/Cob Light.webp';
import ledBulb from '../assets/images/LED Bulb.avif';

export interface Product {
  id: string;
  name: string;
  category: 'Industrial' | 'Commercial' | 'Residential' | 'Solar';
  description: string;
  price?: string;
  image: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: '1',
    name: 'AE Down Light',
    category: 'Residential',
    description: 'Ultra-slim 12W recessed round LED downlight with flicker-free technology.',
    image: downLight,
    features: ['IP44 Rated', '90+ CRI', 'Dimmable']
  },
  {
    id: '2',
    name: 'AE Ice Panel Light',
    category: 'Commercial',
    description: 'Modern 18W slim square LED panel light for architectural ceilings.',
    image: panelLight,
    features: ['Flicker-Free', 'UGR < 19', 'Edge-Lit']
  },
  {
    id: '3',
    name: 'AE COB Light',
    category: 'Industrial',
    description: 'Powerful 150W Chip-on-Board (COB) recessed industrial light with advanced heat-sink design.',
    image: cobLight,
    features: ['IP65 Waterproof', 'IK10 Impact', 'Thermal Management']
  },
  {
    id: '4',
    name: 'AE LED Bulb',
    category: 'Solar',
    description: 'High-efficiency smart LED bulb with solar charging capabilities, ideal for outdoor and backup lighting.',
    image: ledBulb,
    features: ['Solar Rechargeable', 'Auto-On', 'Wireless']
  }
];

