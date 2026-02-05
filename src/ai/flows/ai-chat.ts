// Client-Side Mock Logic
// 'use server' REMOVED to allow static export

import { AIChatInput, AIChatOutput } from './ai-chat.schemas';
import { languages } from '@/lib/languages';

// Mock Logic Helper
function getSmartMockResponse(prompt: string): string {
  const p = prompt.toLowerCase();

  // Greetings
  if (p.match(/\b(hi|hello|hey|namaste|vanakkam)\b/)) {
    return "Hello! I am your CropNavi Assistant. I can help you with crop recommendations, weather updates, market prices, and disease detection. What would you like to know today?";
  }

  // Weather triggers
  if (p.includes('weather') || p.includes('rain') || p.includes('temperature') || p.includes('climate')) {
    return "Based on your location, the weather looks vital for your crops today. I recommend checking the 'Weather' tab on your dashboard for the detailed 7-day forecast. Generally, ensure your irrigation aligns with the upcoming rainfall predictions to save water.";
  }

  // Market/Price triggers
  if (p.includes('price') || p.includes('market') || p.includes('rate') || p.includes('cost') || p.includes('mandi')) {
    return "Market prices are fluctuating currently. Tomato and Onion prices have seen a slight upward trend in local mandis this week. For the exact real-time prices in your specific district, please visit the 'Market' section of CropNavi where we list daily updates.";
  }

  // Disease/Health triggers
  if (p.includes('disease') || p.includes('pest') || p.includes('bug') || p.includes('infection') || p.includes('leaf')) {
    return "Crop health is critical. If you suspect a disease, please use the 'Disease Detection' feature to upload a photo of the affected plant. I can analyze the image to identify the specific pest or pathogen and suggest organic remedies.";
  }

  // Fertilizer/Soil
  if (p.includes('fertilizer') || p.includes('soil') || p.includes('nutrient') || p.includes('organic')) {
    return "For optimal soil health, I recommend a balanced approach. Using organic compost (FYM) along with bio-fertilizers like Azospirillum can greatly improve yield. Have you tested your soil recently? Soil testing is the best way to determine the exact N-P-K requirement.";
  }

  // Crops/Growing
  if (p.includes('crop') || p.includes('grow') || p.includes('plant') || p.includes('seed')) {
    return "Choosing the right crop depends on your soil type and current season. Currently, groundnut and maize are performing well in many regions. Ensure you select certified seeds for better germination rates. Would you like a specific recommendation for your land?";
  }

  // Government Schemes
  if (p.includes('scheme') || p.includes('subsidy') || p.includes('loan') || p.includes('kisan')) {
    return "There are several active schemes like PM-KISAN and crop insurance subsidies available. I suggest visiting your local agriculture office or the 'Schemes' section in our app to apply. Timely application is key to receiving benefits.";
  }

  // Default fallback (Generic but plausible)
  return "That is an important topic for farming. To give you the most accurate advice, I would need a bit more detail. Could you specify the crop or region you are asking about? I am here to assist with all your agricultural needs.";
}

export async function aiChat(input: AIChatInput): Promise<AIChatOutput> {
  // SIMULATED LATENCY to feel like AI
  await new Promise(resolve => setTimeout(resolve, 800));

  try {
    let response = getSmartMockResponse(input.prompt);

    // Mock Translation (Client Side) 
    // Since we removed 'use server', translatePageContent won't work if it relies on server.
    // We'll skip translation for the mock to keep it simple and compliant with static export.

    return { response };

  } catch (error) {
    console.error('Mock Chat Error:', error);
    return { response: "I am here to help. Could you please rephrase that?" };
  }
}
