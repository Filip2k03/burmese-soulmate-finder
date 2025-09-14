
export interface Partner {
  name: string;
  birthday: string; // YYYY-MM-DD
}

export interface CompatibilityResult {
  id: string; // e.g., a timestamp or a hash of names
  partner1: Partner;
  partner2: Partner;
  score: number; // 0-100
  analysis: string; // Detailed astrological analysis
  geminiAdvice: string; // AI-generated advice
  date: string; // Date of calculation
}

export interface SoulmatePrediction {
  description: string;
  imageUrl: string;
}

export interface SinglePersonResult {
    id: string;
    name: string;
    birthday: string;
    preferences: string;
    idealPartnerDescription: string;
    idealPartnerImageUrl?: string;
    date: string;
}