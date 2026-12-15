//components/ai-assistant/types.ts
export interface FAQItem {
  ru: string;
  kz: string;
  answer: string;
  category?: string;
}

export interface Message {
  text: string;
  sender: 'user' | 'ai';
  time: string;
}