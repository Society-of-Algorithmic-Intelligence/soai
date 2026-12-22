export type IntelligenceX2027RegistrationOption = {
  amount: number;
  currency: string;
  priceId: string;
};

export type IntelligenceX2027PriceTier = {
  key: string;
  label: string;
  deadline?: string;
  member?: IntelligenceX2027RegistrationOption;
  nonMember?: IntelligenceX2027RegistrationOption;
};

// Populate with prices and Stripe Price IDs created for IntelligenceX 2027.
// Do not copy the 2026 amounts or Price IDs into this list.
export const intelligenceX2027Prices: IntelligenceX2027PriceTier[] = [];
