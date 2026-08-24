export const FOOD_STATUS = { AVAILABLE: 'AVAILABLE', RESERVED: 'RESERVED', IN_TRANSIT: 'IN_TRANSIT', DELIVERED: 'DELIVERED', EXPIRED: 'EXPIRED' };
export const CATEGORY_EMOJI = { Vegetables: '🥬', Bakery: '🍞', Fruits: '🍎', Dairy: '🥛', 'Prepared Meals': '🍱', 'Canned Goods': '🥫' };
export const FOOD_CATEGORIES = [
  { value: 'Vegetables', label: 'Vegetables & Greens', icon: '🥬', desc: 'Fresh produce, leafy greens' },
  { value: 'Bakery', label: 'Bakery & Bread', icon: '🍞', desc: 'Sourdough, pastries, baguettes' },
  { value: 'Prepared Meals', label: 'Prepared Meals', icon: '🍱', desc: 'Cooked chef dishes, box meals' },
  { value: 'Fruits', label: 'Fresh Fruits', icon: '🍎', desc: 'Apples, citrus, bananas, berries' },
  { value: 'Dairy', label: 'Dairy & Eggs', icon: '🥛', desc: 'Milk, cheese, yogurt, eggs' },
  { value: 'Canned Goods', label: 'Canned & Grains', icon: '🥫', desc: 'Beans, rice, pasta, shelf stable' },
];
export const STORAGE_TYPES = ['Ambient / Dry', 'Refrigerated (2-4°C)', 'Frozen (-18°C)', 'Insulated Thermal Hot'];
export const DIETARY_TAGS = ['Halal', 'Kosher', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Nut-Free', 'Organic'];
export const calculateImpact = (kg) => {
  const n = parseFloat(kg) || 0;
  return { meals: Math.round(n * 2), co2Kg: parseFloat((n * 2.5).toFixed(1)), waterLiters: Math.round(n * 840), economicValue: Math.round(n * 5.8) };
};
export const filterFoods = (foods, search, cat) => foods.filter(f => {
  const ms = !search || f.foodName?.toLowerCase().includes(search.toLowerCase()) || f.category?.toLowerCase().includes(search.toLowerCase()) || f.donorName?.toLowerCase().includes(search.toLowerCase());
  const mc = !cat || cat === 'ALL' || f.category?.toUpperCase() === cat.toUpperCase();
  return ms && mc;
});
