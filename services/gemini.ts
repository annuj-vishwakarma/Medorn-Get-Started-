
import { FEATURES } from '../constants.tsx';

/**
 * Simulates an AI response locally without requiring an API key.
 * This ensures the app is fully functional and interactive offline.
 */
export const getAIResponse = async (userPrompt: string): Promise<string> => {
  // Artificial delay to simulate "thinking"
  await new Promise(resolve => setTimeout(resolve, 800));

  const prompt = userPrompt.toLowerCase();
  
  // Logic-based responses based on Medorn features
  if (prompt.includes('dcr') || prompt.includes('reporting') || prompt.includes('daily')) {
    return "Our Daily Call Reporting (DCR) module is designed for speed. MRs can log visits in seconds, even offline. It includes smart validation to ensure data integrity.";
  }
  
  if (prompt.includes('gps') || prompt.includes('tracking') || prompt.includes('location') || prompt.includes('fake')) {
    return "Medorn uses Geo-fencing and GPS validation. This prevents 'fake' reporting by ensuring the MR is physically present at the doctor's clinic during the check-in.";
  }
  
  if (prompt.includes('sample') || prompt.includes('gift') || prompt.includes('stock')) {
    return "The Sample & Gift Inventory module tracks every item distributed. It helps with regulatory compliance and ensures your MRs never run out of essential promo materials.";
  }
  
  if (prompt.includes('plan') || prompt.includes('tour') || prompt.includes('schedule')) {
    return "Tour Planning helps managers optimize field coverage. You can set monthly targets and the system will alert you if an MR deviates from their approved route.";
  }
  
  if (prompt.includes('sales') || prompt.includes('analytics') || prompt.includes('data') || prompt.includes('report')) {
    return "Our Analytics suite integrates primary and secondary sales data. You can view market penetration by specialty, region, or individual performance in real-time.";
  }

  if (prompt.includes('hello') || prompt.includes('hi')) {
    return "Hello! I'm the Medorn Assistant. I can tell you about our DCR reporting, GPS tracking, Sample management, or Sales Analytics. What would you like to explore?";
  }

  // Default fallback
  return "That's an interesting question. While I focus mainly on MR Reporting features (DCR, GPS Tracking, Samples, and Analytics), I'd recommend checking our 'Feature Index' section for specific technical details on that module.";
};
