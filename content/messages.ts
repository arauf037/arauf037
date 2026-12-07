export type Message = {
  id: string;
  /** English label shown on the closed card */
  label: string;
  /** Short Urdu message revealed on tap */
  urdu: string;
};

// ✏️ Keep each Urdu message to 1–2 lines.
export const messages: Message[] = [
  { id: "quality", label: "Something I appreciate", urdu: "یہاں ان کی کوئی ایسی خوبی لکھیں جو آپ کو سب سے زیادہ پسند ہے۔" },
  { id: "family", label: "What you do for our family", urdu: "گھر اور بچوں کے لیے وہ جو کچھ خاموشی سے کرتی ہیں، اس کا ذکر یہاں کریں۔" },
  { id: "moment", label: "A moment I remember", urdu: "کوئی چھوٹا سا لمحہ جو آج بھی آپ کو یاد ہے۔" },
  { id: "smile", label: "Something that makes me smile", urdu: "وہ بات جو آپ کو بے ساختہ مسکرانے پر مجبور کر دیتی ہے۔" },
  { id: "thanks", label: "A simple thank-you", urdu: "شکریہ۔ سیدھا اور سچا۔" },
  { id: "know", label: "Just so you know", urdu: "یہاں وہ بات لکھیں جو آپ اکثر کہنا چاہتے ہیں مگر کہہ نہیں پاتے۔" },
];
