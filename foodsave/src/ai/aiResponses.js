export const getAIResponse = (question) => {
  const q = question.toLowerCase();

  if (q.includes('donate') || q.includes('how to list') || q.includes('donor')) {
    return '🌱 **To list a food donation**:\n1. Open **"Donate Food"** in your Donor Portal.\n2. Select the category (Vegetables, Bakery, Prepared Meals, Dairy, Fruits, or Canned Goods).\n3. Enter quantity, safe consumption expiry date, and storage requirements (e.g. Refrigerated 2-4°C).\n4. Specify your kitchen pickup bay.\n\nOur AI instantly matches and notifies verified nearby charities!';
  }

  if (q.includes('request') || q.includes('need food') || q.includes('charity') || q.includes('shelter')) {
    return '🍽️ **To claim or request food for your charity**:\n- **Instant Claim**: Visit the **Surplus Food Market** to claim live food donations within 15 km.\n- **Broadcast Need**: Use **"Request Food"** to specify exact dietary requirements (e.g., 50 kg Halal produce for 120 people). Nearby donors will be notified immediately.';
  }

  if (q.includes('recipe') || q.includes('cook') || q.includes('leftover') || q.includes('stale bread') || q.includes('vegetables')) {
    return '👨‍🍳 **Chef AI Surplus Recipe Suggestion**:\n- **Surplus Greens & Veggies**: Make a *Hearty Minestrone Soup* or *Frittata Bake* by sautéing greens with olive oil, garlic, and canned beans.\n- **Day-Old Bread**: Transform into *Golden Garlic Croutons*, *French Toast Casserole*, or rustic *Panzanella Tuscan Salad*.\n- **Ripe Fruits**: Blend into *Smoothie Purees* or bake into a *Warm Fruit Crumble*.';
  }

  if (q.includes('co2') || q.includes('carbon') || q.includes('impact') || q.includes('methane') || q.includes('formula')) {
    return '🌍 **Carbon Offset Accounting Model**:\n- Every **1 kg** of food diverted from landfill averts approximately **2.5 kg of CO2 equivalent emissions** (averted anaerobic methane degradation).\n- Plus, it saves ~**840 liters** of embedded agricultural irrigation water and provides **2 nutritious meals** to vulnerable individuals!';
  }

  if (q.includes('tax') || q.includes('receipt') || q.includes('certificate') || q.includes('deduction')) {
    return '📜 **Tax & ESG Compliance**:\nEvery donation completed on FoodSaver automatically issues a cryptographically verified donation receipt with fair market value estimates, compliant with corporate tax deductions and CSR Scope 3 disclosures.';
  }

  if (q.includes('safe') || q.includes('temperature') || q.includes('hygiene') || q.includes('spoil')) {
    return '🛡️ **Food Safety Protocol Guidelines**:\n- **Cold Chain**: Perishables must remain below **4°C (40°F)**.\n- **Hot Food**: Cooked meals must be maintained above **60°C (140°F)** or rapid-chilled within 2 hours.\n- **Packaging**: Items must be sealed in food-grade, tamper-evident containers with clear allergen labels.';
  }

  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return 'Hello! 👋 I am your **FoodSaver AI Assistant**. I can help you list donations, claim surplus food, calculate carbon offsets, or provide recipe ideas for surplus ingredients. How can I assist you today?';
  }

  if (q.includes('thank') || q.includes('thanks')) {
    return 'You are very welcome! Together, we are creating a sustainable zero-waste future. Feel free to ask if you need anything else! 🍃';
  }

  return 'I can assist you with: \n• Listing surplus food & pickup logistics\n• Claiming donations for non-profits\n• Calculating CO2 and water impact metrics\n• Surplus ingredient recipe ideas\n• Food safety and cold-chain guidelines\n\nWhat would you like to explore?';
};
