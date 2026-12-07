export type Message = {
  id: string;
  /** English label shown on the closed card */
  label: string;
  /** Short Urdu message revealed on tap */
  urdu: string;
};

// Keep each Urdu message to 1–2 lines.
export const messages: Message[] = [
  { id: "quality", label: "Something I appreciate", urdu: "تمہاری موجودگی سے ہی مجھے سکون کا احساس ہوتا ہے۔ تم ہو تو سب ٹھیک لگتا ہے۔" },
  { id: "family", label: "What you do for our family", urdu: "گھر اور بچوں کا تم جس طرح بے حد خیال رکھتی ہو، وہ میں ہر روز دیکھتا ہوں، چاہے کہہ نہ پاؤں۔" },
  { id: "thanks", label: "A simple thank-you", urdu: "میری ہر بات کو تم اہمیت دیتی ہو اور اسے پورا کرتی ہو۔ یہ بھروسہ میرے لیے بہت بڑی بات ہے۔ شکریہ۔" },
  { id: "know", label: "Just so you know", urdu: "شاید میں اکثر کہتا نہیں، لیکن تم میرے لیے بہت خاص ہو۔ آٹھ سال بعد بھی، اور ہمیشہ۔" },
];
