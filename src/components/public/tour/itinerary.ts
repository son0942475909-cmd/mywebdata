import { MY_LAM_AMENITIES, type MyLamAmenity } from '../../../data/myLamFacts';
import { PROJECT_IMAGES } from '../../../data/projectData';

// These are visit paths, not surveyed coordinates. Keep the hash stable when replacing a render.
export type StopId =
  | 'toan-canh'
  | 'cong-vao'
  | 'vinpearl'
  | 'seiko-onsen'
  | 'vinmec'
  | 'vinwonders'
  | 'j-town'
  | 'san-golf'
  | 'cong-vien';

export interface Stop {
  id: StopId;
  parent?: StopId;
  title: string;
  label: string;
  image: string;
  alt: string;
  focus: number;
  scale?: number;
  contextOnly?: boolean;
  amenity?: MyLamAmenity;
}

function amenity(id: string) {
  const match = MY_LAM_AMENITIES.find((item) => item.id === id);
  if (!match) throw new Error(`Unknown amenity: ${id}`);
  return match;
}

export const stops: Stop[] = [
  {
    id: 'toan-canh',
    title: 'Vinhomes Mỹ Lâm',
    label: 'Toàn cảnh',
    image: PROJECT_IMAGES.resortAerial,
    alt: 'Thung lũng Mỹ Lâm và mặt hồ nhìn từ trên cao',
    focus: 52,
  },
  {
    id: 'cong-vao',
    parent: 'toan-canh',
    title: 'Cổng vào Mỹ Lâm',
    label: 'Cổng vào',
    image: PROJECT_IMAGES.lakeVilla,
    alt: 'Lối đi giữa khu nhà ven hồ và mặt nước',
    focus: 47,
  },
  {
    id: 'vinpearl',
    parent: 'cong-vao',
    title: 'Vinpearl Onsen Resort',
    label: 'Nghỉ dưỡng',
    image: PROJECT_IMAGES.heroHotel,
    alt: 'Khu nghỉ dưỡng trên sườn núi',
    focus: 72,
    amenity: amenity('am-1'),
  },
  {
    id: 'seiko-onsen',
    parent: 'vinpearl',
    title: 'Seiko Onsen',
    label: 'Tắm khoáng',
    image: PROJECT_IMAGES.forestOnsen,
    alt: 'Bể khoáng ngoài trời giữa rừng',
    focus: 56,
    amenity: amenity('am-4'),
  },
  {
    id: 'vinmec',
    parent: 'vinpearl',
    title: 'Vinmec',
    label: 'Chăm sóc sức khỏe',
    image: PROJECT_IMAGES.resortAerial,
    alt: 'Cảnh quan chung ven hồ nhìn từ trên cao',
    focus: 27,
    scale: 1.36,
    amenity: amenity('am-5'),
    contextOnly: true,
  },
  {
    id: 'vinwonders',
    parent: 'cong-vao',
    title: 'VinWonders Mỹ Lâm',
    label: 'Vui chơi',
    image: PROJECT_IMAGES.vinwondersNight,
    alt: 'Quảng trường giải trí và cổng VinWonders về đêm',
    focus: 52,
    amenity: amenity('am-2'),
  },
  {
    id: 'j-town',
    parent: 'vinwonders',
    title: 'Phố thương mại J-Town',
    label: 'Phố thương mại',
    image: PROJECT_IMAGES.vinwondersNight,
    alt: 'Dãy phố mua sắm trong ánh đèn đêm',
    focus: 9,
    scale: 1.48,
    amenity: amenity('am-3'),
    contextOnly: true,
  },
  {
    id: 'san-golf',
    parent: 'cong-vao',
    title: 'Sân golf 18 hố',
    label: 'Sân golf',
    image: PROJECT_IMAGES.golfMansion,
    alt: 'Đường golf theo sườn đồi lúc hoàng hôn',
    focus: 35,
    amenity: amenity('am-6'),
  },
  {
    id: 'cong-vien',
    parent: 'san-golf',
    title: 'Công viên & trường học',
    label: 'Công viên & trường học',
    image: PROJECT_IMAGES.resortAerial,
    alt: 'Cây xanh và mặt nước trong khu đô thị',
    focus: 78,
    scale: 1.29,
    amenity: amenity('am-7'),
    contextOnly: true,
  },
];

export const overview = stops[0];
export const gate = stops.find((stop) => stop.id === 'cong-vao')!;
export const tour360Link = '#tham-quan/360';
export const destinations = (stop: Stop) =>
  stops.filter((candidate) => candidate.parent === stop.id);
export const stopLink = (stop: Stop) => '#tham-quan/' + stop.id;
export const findStop = (hash: string) => stops.find((stop) => stopLink(stop) === hash) ?? overview;

export function breadcrumbs(stop: Stop): Stop[] {
  const path = [stop];
  while (path[0].parent) {
    const parent = stops.find((candidate) => candidate.id === path[0].parent);
    if (!parent || path.includes(parent)) break;
    path.unshift(parent);
  }
  return path;
}
