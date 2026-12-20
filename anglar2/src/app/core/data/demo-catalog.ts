import { IProducts } from '../apiroot/Interface/http';

// Bundled demo catalog so the shop runs from a clean clone with no external API.
// Replace this seed with a real API client when a backend is available.
export const DEMO_CATEGORIES: string[] = [
  'mobile',
  'laptop',
  'tv',
  'audio',
  'gaming',
  'appliances',
];

export const DEMO_PRODUCTS: IProducts[] = [
  { id: '1', title: 'Nova X5 Smartphone', image: 'assets/categories/mobile.jpg', price: 699, description: 'Demo catalog product: Nova X5 Smartphone by Nova, model X5, in Black.', brand: 'Nova', model: 'X5', color: 'Black', category: 'mobile', discount: 10, popular: true, isaddtocart: false },
  { id: '2', title: 'Orbit Mini Phone', image: 'assets/categories/mobile.jpg', price: 449, description: 'Demo catalog product: Orbit Mini Phone by Orbit, model Mini, in White.', brand: 'Orbit', model: 'Mini', color: 'White', category: 'mobile', discount: 15, popular: false, isaddtocart: false },
  { id: '3', title: 'Pulse Pro Max', image: 'assets/categories/mobile.jpg', price: 999, description: 'Demo catalog product: Pulse Pro Max by Pulse, model Pro Max, in Blue.', brand: 'Pulse', model: 'Pro Max', color: 'Blue', category: 'mobile', discount: 5, popular: true, isaddtocart: false },
  { id: '4', title: 'AeroBook 14 Laptop', image: 'assets/categories/laptop.jpg', price: 1199, description: 'Demo catalog product: AeroBook 14 Laptop by Aero, model Book 14, in Silver.', brand: 'Aero', model: 'Book 14', color: 'Silver', category: 'laptop', discount: 8, popular: true, isaddtocart: false },
  { id: '5', title: 'StudioBook 16 Creator Laptop', image: 'assets/categories/laptop.jpg', price: 1899, description: 'Demo catalog product: StudioBook 16 Creator Laptop by Studio, model Book 16, in Gray.', brand: 'Studio', model: 'Book 16', color: 'Gray', category: 'laptop', discount: 12, popular: false, isaddtocart: false },
  { id: '6', title: 'TravelLite 13 Notebook', image: 'assets/categories/laptop.jpg', price: 849, description: 'Demo catalog product: TravelLite 13 Notebook by TravelLite, model 13, in Black.', brand: 'TravelLite', model: '13', color: 'Black', category: 'laptop', discount: 20, popular: false, isaddtocart: false },
  { id: '7', title: 'VisionMax 55-inch 4K TV', image: 'assets/categories/tv.jpg', price: 749, description: 'Demo catalog product: VisionMax 55-inch 4K TV by VisionMax, model 55UHD, in Black.', brand: 'VisionMax', model: '55UHD', color: 'Black', category: 'tv', discount: 18, popular: true, isaddtocart: false },
  { id: '8', title: 'CinemaLine 65-inch OLED TV', image: 'assets/categories/tv.jpg', price: 1599, description: 'Demo catalog product: CinemaLine 65-inch OLED TV by CinemaLine, model 65OLED, in Black.', brand: 'CinemaLine', model: '65OLED', color: 'Black', category: 'tv', discount: 7, popular: false, isaddtocart: false },
  { id: '9', title: 'RoomView 43-inch Smart TV', image: 'assets/categories/tv.jpg', price: 399, description: 'Demo catalog product: RoomView 43-inch Smart TV by RoomView, model 43FHD, in Gray.', brand: 'RoomView', model: '43FHD', color: 'Gray', category: 'tv', discount: 25, popular: false, isaddtocart: false },
  { id: '10', title: 'EchoPods Wireless Earbuds', image: 'assets/categories/audio.jpg', price: 129, description: 'Demo catalog product: EchoPods Wireless Earbuds by Echo, model Pods, in White.', brand: 'Echo', model: 'Pods', color: 'White', category: 'audio', discount: 30, popular: true, isaddtocart: false },
  { id: '11', title: 'BassLine Over-Ear Headphones', image: 'assets/categories/audio.jpg', price: 249, description: 'Demo catalog product: BassLine Over-Ear Headphones by BassLine, model H900, in Black.', brand: 'BassLine', model: 'H900', color: 'Black', category: 'audio', discount: 14, popular: false, isaddtocart: false },
  { id: '12', title: 'RoomSound Bluetooth Speaker', image: 'assets/categories/audio.jpg', price: 179, description: 'Demo catalog product: RoomSound Bluetooth Speaker by RoomSound, model S2, in Blue.', brand: 'RoomSound', model: 'S2', color: 'Blue', category: 'audio', discount: 22, popular: false, isaddtocart: false },
  { id: '13', title: 'StrikePro Gaming Controller', image: 'assets/categories/gaming.jpg', price: 79, description: 'Demo catalog product: StrikePro Gaming Controller by Strike, model Pro Pad, in Black.', brand: 'Strike', model: 'Pro Pad', color: 'Black', category: 'gaming', discount: 16, popular: true, isaddtocart: false },
  { id: '14', title: 'HyperPlay Gaming Console', image: 'assets/categories/gaming.jpg', price: 499, description: 'Demo catalog product: HyperPlay Gaming Console by HyperPlay, model One, in White.', brand: 'HyperPlay', model: 'One', color: 'White', category: 'gaming', discount: 6, popular: true, isaddtocart: false },
  { id: '15', title: 'MechForce Gaming Keyboard', image: 'assets/categories/gaming.jpg', price: 149, description: 'Demo catalog product: MechForce Gaming Keyboard by MechForce, model K87, in Gray.', brand: 'MechForce', model: 'K87', color: 'Gray', category: 'gaming', discount: 19, popular: false, isaddtocart: false },
  { id: '16', title: 'BrewMaster Coffee Maker', image: 'assets/categories/appliances.jpg', price: 189, description: 'Demo catalog product: BrewMaster Coffee Maker by BrewMaster, model CM12, in Silver.', brand: 'BrewMaster', model: 'CM12', color: 'Silver', category: 'appliances', discount: 21, popular: false, isaddtocart: false },
  { id: '17', title: 'AirFlow Tower Fan', image: 'assets/categories/appliances.jpg', price: 119, description: 'Demo catalog product: AirFlow Tower Fan by AirFlow, model T3, in White.', brand: 'AirFlow', model: 'T3', color: 'White', category: 'appliances', discount: 28, popular: false, isaddtocart: false },
  { id: '18', title: 'CleanBot Robot Vacuum', image: 'assets/categories/appliances.jpg', price: 349, description: 'Demo catalog product: CleanBot Robot Vacuum by CleanBot, model R9, in Black.', brand: 'CleanBot', model: 'R9', color: 'Black', category: 'appliances', discount: 11, popular: true, isaddtocart: false },
];
