/* =====================================================================
   ہماری کہانی / OUR STORY — all the words live here.
   Edit this file only. Everything marked ✏️ is a DRAFT for you to make
   truly yours: add real names, real memories, inside jokes.
   ===================================================================== */
window.CONTENT = {

  /* ---- dates (Pakistan time, +05:00) ---- */
  weddingDate: "2018-12-24T00:00:00+05:00",   // ✏️ exact wedding day/time if different
  unlockAt:    "2026-12-24T00:00:00+05:00",   // app opens at this moment
  anniversaryYears: 8,

  /* ---- names ---- */
  herName: { ur: "میری جان", en: "My love" },   // ✏️ put her real name / pet name
  hisName: { ur: "تمہارا", en: "Yours" },        // ✏️ sign-off

  /* ---- optional media (put files in www/media/, leave "" to skip) ---- */
  music: "",                                    // e.g. "media/song.mp3"

  ui: {
    appTitle: { ur: "ہماری کہانی", en: "Our Story" },
    lockTitle: { ur: "ایک خاص دن آ رہا ہے", en: "A special day is coming…" },
    lockSub: { ur: "یہ تحفہ ۲۴ دسمبر کو کھلے گا", en: "This gift opens on December 24" },
    days: { ur: "دن", en: "days" }, hours: { ur: "گھنٹے", en: "hours" },
    minutes: { ur: "منٹ", en: "minutes" }, seconds: { ur: "سیکنڈ", en: "seconds" },
    years: { ur: "سال", en: "years" },
    begin: { ur: "کھولو", en: "Open" },
    scroll: { ur: "نیچے جاؤ", en: "scroll down" },
    counterTitle: { ur: "ہمارا ساتھ", en: "Our time together" },
    timelineTitle: { ur: "ہمارا سفر", en: "Our journey" },
    reasonsTitle: { ur: "تم سے محبت کی وجوہات", en: "Why I love you" },
    swipe: { ur: "← سوائپ کرو", en: "swipe →" },
    voiceTitle: { ur: "میری آواز، تمہارے لیے", en: "My voice, for you" },
    voiceSub: { ur: "ہیڈفون لگا لو، اور پلے دباؤ", en: "Put on your headphones and press play" },
    lettersTitle: { ur: "جب بھی ضرورت ہو…", en: "Open when…" },
    lettersSub: { ur: "ہر خط کو اپنے وقت پر کھولنا", en: "Open each letter at the right moment" },
    verseTitle: { ur: "دل کی بات", en: "From my heart" },
    finalTitle: { ur: "آخری تحفہ", en: "One last gift" },
    finalBtn: { ur: "آخری تحفہ کھولو 🎁", en: "Open the last gift 🎁" },
    lang: { ur: "English", en: "اردو" },
    mute: { ur: "🔊", en: "🔊" }
  },

  /* ---- opening ---- */
  welcome: {
    title: { ur: "سالگرہ مبارک", en: "Happy Anniversary" },
    line: {
      ur: "آٹھ سال ہو گئے… اور دل آج بھی وہیں ہے جہاں پہلے دن تھا — تمہارے پاس۔",
      en: "Eight years… and my heart is still exactly where it was on day one — with you."
    }
  },

  counterNote: {
    ur: "یہ ان لمحوں کی گنتی ہے جو ہم نے ساتھ جیے۔ ہر ایک لمحے کے لیے شکریہ۔",
    en: "This is the count of every moment we have lived side by side. Thank you for each one."
  },

  /* ---- timeline: one entry per chapter. photo is optional ---- */
  /* ✏️ replace the text with the REAL memory; add photo: "media/photos/2018.jpg" */
  timeline: [
    { year: "2018", photo: "",
      title: { ur: "جس دن سب شروع ہوا", en: "The day it all began" },
      text: { ur: "دسمبر کی ایک سرد شام، لاہور کی روشنیوں میں، ہم نے ایک دوسرے سے عمر بھر کا وعدہ کیا۔ مجھے نہیں معلوم تھا کہ میں اپنی زندگی کی سب سے خوبصورت دعا قبول ہوتے دیکھ رہا ہوں۔",
              en: "On a cold December evening in Lahore, we promised each other forever. I didn't know I was watching the most beautiful prayer of my life being answered." } },
    { year: "2019", photo: "",
      title: { ur: "نیا گھر، نئے خواب", en: "A new home, new dreams" },
      text: { ur: "پہلا سال سیکھنے کا تھا — ایک دوسرے کی عادتیں، پسند ناپسند، اور چائے کے کپ میں چینی کتنی ہو! ✏️ یہاں اپنی کوئی خاص یاد لکھو۔",
              en: "The first year was about learning each other — habits, likes, and exactly how much sugar goes in the tea! ✏️ Add one of your own memories here." } },
    { year: "2020", photo: "",
      title: { ur: "مشکل وقت، مضبوط ساتھ", en: "Hard times, stronger together" },
      text: { ur: "جب دنیا رک گئی تھی، تب بھی تمہارا ساتھ میرے لیے سب کچھ چلاتا رہا۔ تم نے مجھے سکھایا کہ گھر دیواروں سے نہیں، لوگوں سے بنتا ہے۔",
              en: "When the world stood still, your presence kept everything moving for me. You taught me that a home is made of people, not walls." } },
    { year: "2021", photo: "",
      title: { ur: "✏️ ایک خاص یاد", en: "✏️ A special memory" },
      text: { ur: "یہاں وہ دن لکھو جو تمہیں سب سے زیادہ یاد ہے — کوئی سفر، کوئی ہنسی، کوئی چھوٹی سی بات جو صرف ہم دونوں جانتے ہیں۔",
              en: "Write the day you remember most — a trip, a laugh, a tiny thing only the two of us know." } },
    { year: "2022", photo: "",
      title: { ur: "✏️ ایک اور باب", en: "✏️ Another chapter" },
      text: { ur: "ہر سال کے ساتھ تم میری زندگی میں اور گہری ہوتی گئی ہو۔ ✏️ اس سال کی کوئی یاد یہاں لکھو۔",
              en: "With every year you grew deeper into my life. ✏️ Add something from this year." } },
    { year: "2023", photo: "",
      title: { ur: "✏️ تمہاری قربانیاں", en: "✏️ Your sacrifices" },
      text: { ur: "مجھے معلوم ہے تم نے میرے لیے کتنی چھوٹی بڑی باتیں خاموشی سے برداشت کیں۔ میں نے شاید کبھی کہا نہیں، مگر دیکھا سب ہے، اور قدر بھی ہے۔",
              en: "I know how many things, big and small, you have quietly carried for me. I may not have said it, but I saw all of it, and I am grateful." } },
    { year: "2024", photo: "",
      title: { ur: "✏️ ہماری ہنسی", en: "✏️ Our laughter" },
      text: { ur: "وہ لطیفہ، وہ مذاق، وہ ہنسی جو کوئی اور نہیں سمجھ سکتا — یہاں لکھو۔",
              en: "That joke, that look, that laugh nobody else understands — write it here." } },
    { year: "2025", photo: "",
      title: { ur: "✏️ ایک دوسرے کا سہارا", en: "✏️ Each other's strength" },
      text: { ur: "جب میں تھک گیا، تم نے مجھے سنبھالا۔ جب تم تھک گئیں، میں نے سیکھا کہ تمہیں کیسے سنبھالنا ہے۔ یہی تو شادی ہے۔",
              en: "When I was tired, you held me up. When you were tired, I learned how to hold you. That's what marriage is." } },
    { year: "2026", photo: "",
      title: { ur: "آج، آٹھ سال بعد", en: "Today, eight years later" },
      text: { ur: "اور آج بھی، اگر مجھے دوبارہ چننے کا موقع ملے، تو میں ہر بار تمہیں چنوں گا۔",
              en: "And today, if I were given the chance to choose again, I would choose you — every single time." } }
  ],

  /* ---- reasons (swipe cards). ✏️ add your own, make them specific! ---- */
  reasons: [
    { ur: "تمہاری مسکراہٹ میرے سارے دن کی تھکن مٹا دیتی ہے۔", en: "Your smile erases the tiredness of my whole day." },
    { ur: "تم بغیر کہے میرے دل کی بات سمجھ جاتی ہو۔", en: "You understand my heart without me saying a word." },
    { ur: "تمہاری دعائیں ہمیشہ میرے ساتھ چلتی ہیں۔", en: "Your prayers always walk beside me." },
    { ur: "تم نے میرے گھر کو گھر بنایا ہے۔", en: "You turned my house into a home." },
    { ur: "مشکل وقت میں تم میرا حوصلہ بن جاتی ہو۔", en: "In hard times, you become my courage." },
    { ur: "تمہارا خیال رکھنا مجھے بہتر انسان بناتا ہے۔", en: "Caring for you makes me a better man." },
    { ur: "تمہارے ہاتھ کی سادہ سی چائے بھی مجھے سکون دیتی ہے۔", en: "Even a simple cup of tea from your hands brings me peace." },
    { ur: "کیونکہ تم تم ہو — اور مجھے بس تم ہی چاہیے۔", en: "Because you are you — and you are all I ever wanted." }
  ],

  /* ---- voice notes: record on your phone, save as .mp3/.m4a into www/media/voice/ ---- */
  voice: [
    // { title: { ur: "پہلا پیغام", en: "First message" }, file: "media/voice/1.mp3" },
    // { title: { ur: "شکریہ", en: "Thank you" },          file: "media/voice/2.mp3" },
  ],

  /* ---- open-when letters ---- */
  letters: [
    { icon: "🌧️", label: { ur: "جب تم اداس ہو", en: "…when you are sad" },
      text: { ur: "میری جان، اگر تم یہ پڑھ رہی ہو تو شاید دل بوجھل ہے۔ بس اتنا یاد رکھنا: تم اکیلی نہیں ہو، اور کبھی نہیں ہو گی۔ یہ وقت گزر جائے گا، اور میں ہر لمحہ تمہارے ساتھ ہوں۔ آنکھیں بند کرو، گہری سانس لو، اور سوچو کہ میں تمہارا ہاتھ تھامے کھڑا ہوں۔",
              en: "My love, if you're reading this, your heart may be heavy. Just remember: you are not alone, and you never will be. This will pass, and I am with you every moment. Close your eyes, breathe deeply, and imagine me standing here holding your hand." } },
    { icon: "🌙", label: { ur: "جب تم تھک گئی ہو", en: "…when you are tired" },
      text: { ur: "تم سب کا خیال رکھتی ہو، مگر آج میں چاہتا ہوں کہ تم اپنا خیال رکھو۔ رک جاؤ، آرام کرو۔ کام انتظار کر لیں گے۔ تم میری زندگی کی سب سے قیمتی چیز ہو، اور قیمتی چیزوں کو آرام چاہیے ہوتا ہے۔",
              en: "You take care of everyone, but today I want you to take care of yourself. Stop, rest. The work can wait. You are the most precious thing in my life, and precious things need rest." } },
    { icon: "💭", label: { ur: "جب تم مجھے یاد کرو", en: "…when you miss me" },
      text: { ur: "میں جہاں بھی ہوں، میرا دل تمہارے پاس رہتا ہے۔ فاصلے جسموں کے ہوتے ہیں، دلوں کے نہیں۔ بس تھوڑا انتظار، پھر میں تمہارے پاس ہوں گا — اور چائے ساتھ پئیں گے۔",
              en: "Wherever I am, my heart stays with you. Distance belongs to bodies, not hearts. Just a little while, and I'll be right beside you — and we'll have tea together." } },
    { icon: "😄", label: { ur: "جب تمہیں ہنسنا ہو", en: "…when you need a smile" },
      text: { ur: "✏️ یہاں کوئی ایسی بات لکھو جو صرف تم دونوں کو ہنسا دے — کوئی پرانا مذاق، کوئی شرارت۔ (مثلاً: وہ دن جب… 😂)",
              en: "✏️ Write something only the two of you find funny — an old joke, a silly moment. (e.g. that day when… 😂)" } },
    { icon: "💍", label: { ur: "ہماری سالگرہ پر", en: "…on our anniversary" },
      text: { ur: "تم نے مجھے محبت کرنا نہیں، نبھانا سکھایا ہے۔ آٹھ سال گزر گئے، اور مجھے ایسا لگتا ہے جیسے کل کی بات ہو۔ اللہ ہمیں یوں ہی ساتھ رکھے، آخری سانس تک۔",
              en: "You didn't just teach me to love — you taught me to keep loving. Eight years have passed and it feels like yesterday. May Allah keep us together like this, until our last breath." } }
  ],

  /* ---- couplet / poetry. ✏️ replace with her favourite shair or a song you share ---- */
  verse: {
    ur: "تم ملے تو لگا زندگی مکمل ہے،\nورنہ یہ دل تو برسوں سے ادھورا تھا۔",
    en: "When I found you, life felt complete,\nFor my heart had been unfinished for years.",
    credit: { ur: "— تمہارے لیے، دل سے", en: "— for you, from the heart" }
  },

  /* ---- final surprise. ✏️ make it REAL: a dinner, a trip, a gift location ---- */
  final: {
    title: { ur: "آج شام تیار رہنا…", en: "Be ready this evening…" },
    text: {
      ur: "یہ ایپ تو بس ایک چھوٹا سا تحفہ تھی۔ اصل تحفہ آج شام تمہارا منتظر ہے۔ ✏️ (یہاں لکھو: رات کے کھانے کی بکنگ / سفر / کوئی خاص چیز)\n\nمیں تم سے بہت محبت کرتا ہوں، آج بھی، کل بھی، ہمیشہ۔",
      en: "This app was only a small gift. The real one is waiting for you this evening. ✏️ (Write here: dinner reservation / trip / something special)\n\nI love you so much — today, tomorrow, always."
    }
  }
};
