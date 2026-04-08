export const getAIResponse = (question) => {
  const q = question.toLowerCase();

  if (q.includes('donate') || q.includes('donation')) {
    return 'To donate food: 1) Click "Donate Food" in your dashboard 2) Fill in food details (type, quantity, expiry) 3) Add pickup address 4) Submit. We\'ll match you with nearby recipients and arrange pickup!';
  }

  if (q.includes('request') || q.includes('need food')) {
    return 'To request food: 1) Go to "Request Food" 2) Specify food type and quantity needed 3) Set urgency level 4) Provide delivery address. You\'ll receive notifications when donations are available!';
  }

  if (q.includes('how') && q.includes('work')) {
    return 'FoodSaver connects food donors with recipients. Donors list surplus food, recipients request what they need, and our AI matches them based on location, food type, and urgency. Admins approve requests, and we track the impact!';
  }

  if (q.includes('impact') || q.includes('stats')) {
    return 'Your impact is tracked in real-time! Check your Analytics page to see: total food saved (kg), people fed, CO2 emissions prevented, and donation trends. Every contribution makes a difference!';
  }

  if (q.includes('profile') || q.includes('account')) {
    return 'Manage your profile in Settings: update contact info, change password, set notification preferences, and view account details. Keep your information current for smooth operations!';
  }

  if (q.includes('help') || q.includes('support')) {
    return 'I can help with: donations, requests, tracking impact, account settings, and platform navigation. What specific question do you have?';
  }

  if (q.includes('thank') || q.includes('thanks')) {
    return 'You\'re welcome! Happy to help. Together we\'re reducing food waste and feeding communities! 🌱';
  }

  return 'I can help you with donations, requests, impact tracking, and platform navigation. Could you please rephrase your question or choose from the quick questions above?';
};
