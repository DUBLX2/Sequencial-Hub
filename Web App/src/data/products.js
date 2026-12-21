// src/data/products.js
// One list of every product. Shop, ProductDetail and Cart will all read from here,
// so a price or name only has to be changed once. The backend will replace this later.

// Draws a grey placeholder picture with a label, until you have real photos.
const placeholder = (label) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="100%" height="100%" fill="#ddd"/><text x="50%" y="50%" text-anchor="middle" font-family="Arial" font-size="40" fill="#555">${label}</text></svg>`
  );

// Each id is unique. "category" is what the shop uses to group products.
const items = [
  // interior
  { id: 1, category: 'interior', name: 'Premium Leather Seat Covers', price: 1299, brand: 'CarLux', rating: 4.8, reviews: 245 },
  { id: 2, category: 'interior', name: 'Carbon Fiber Dashboard Kit', price: 2499, brand: 'CarbonMax', rating: 4.9, reviews: 187 },
  { id: 3, category: 'interior', name: 'LED Ambient Lighting System', price: 899, brand: 'AutoLED', rating: 4.7, reviews: 412 },
  { id: 4, category: 'interior', name: 'Performance Steering Wheel', price: 1799, brand: 'ProDrive', rating: 4.6, reviews: 156 },
  { id: 5, category: 'interior', name: 'Custom Floor Mats Set', price: 599, brand: 'GroundStyle', rating: 4.5, reviews: 89 },
  { id: 6, category: 'interior', name: 'Head-Up Display Unit', price: 3299, brand: 'TechDrive', rating: 4.9, reviews: 267 },
  { id: 7, category: 'interior', name: 'Premium Air Filter', price: 349, brand: 'AirMax', rating: 4.4, reviews: 523 },
  { id: 8, category: 'interior', name: 'Door Panel Trim Set', price: 749, brand: 'InteriorPro', rating: 4.6, reviews: 134 },
  // exterior
  { id: 9, category: 'exterior', name: 'Carbon Fiber Front Bumper', price: 3999, brand: 'AeroMax', rating: 4.9, reviews: 298 },
  { id: 10, category: 'exterior', name: 'Lowering Spring Kit', price: 2299, brand: 'ProSuspension', rating: 4.7, reviews: 412 },
  { id: 11, category: 'exterior', name: 'Alloy Wheel Set (20")', price: 5499, brand: 'WheelPro', rating: 4.8, reviews: 567 },
  { id: 12, category: 'exterior', name: 'LED Headlight Upgrade', price: 1899, brand: 'BrightLight', rating: 4.9, reviews: 445 },
  { id: 13, category: 'exterior', name: 'Sporty Side Skirt Set', price: 1599, brand: 'StyleMax', rating: 4.6, reviews: 198 },
  { id: 14, category: 'exterior', name: 'Roof Spoiler Wing', price: 2199, brand: 'AeroMax', rating: 4.7, reviews: 234 },
  { id: 15, category: 'exterior', name: 'Titanium Exhaust Pipe', price: 3599, brand: 'ExhaustPro', rating: 4.8, reviews: 389 },
  { id: 16, category: 'exterior', name: 'Chrome Trim Kit', price: 899, brand: 'ChromeStyle', rating: 4.5, reviews: 267 },
  // products
  { id: 17, category: 'products', name: 'Premium Car Wax (500ml)', price: 299, brand: 'ShineMax', rating: 4.7, reviews: 678 },
  { id: 18, category: 'products', name: 'Microfiber Cleaning Cloth Set', price: 149, brand: 'CleanPro', rating: 4.9, reviews: 892 },
  { id: 19, category: 'products', name: 'Car Phone Mount', price: 199, brand: 'MountTech', rating: 4.6, reviews: 1023 },
  { id: 20, category: 'products', name: 'USB Car Charger (65W)', price: 249, brand: 'PowerDrive', rating: 4.8, reviews: 756 },
  { id: 21, category: 'products', name: 'OBD2 Diagnostic Scanner', price: 899, brand: 'DiagnoTech', rating: 4.7, reviews: 445 },
  { id: 22, category: 'products', name: 'Air Freshener Premium', price: 79, brand: 'AirScent', rating: 4.5, reviews: 234 },
  { id: 23, category: 'products', name: 'Dash Cam 4K Pro', price: 1499, brand: 'CamPro', rating: 4.9, reviews: 612 },
  { id: 24, category: 'products', name: 'Car Cover (Waterproof)', price: 599, brand: 'CoverPro', rating: 4.6, reviews: 389 },
];

// Adds a picture to every product.
export const products = items.map((p) => ({ ...p, image: placeholder(p.name.split(' (')[0]) }));

// Finds one product by id. The id from the web address is text, so convert it to a number.
export const getProduct = (id) => products.find((p) => p.id === Number(id));