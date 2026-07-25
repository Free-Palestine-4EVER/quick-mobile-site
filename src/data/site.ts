/**
 * Every value below traces back to ./facts.json. Nothing here is invented:
 * no prices, no review quotes, no founding date, no years-in-business, no email.
 */

export type Lang = "ar" | "en";

export const facts = {
  name: "Quick mobile",
  nameAr: "كويك موبايل", // transliteration of the real name (facts.json nameAr is null)
  category: "Cell phone store",
  categoryAr: "متجر هواتف خلوية",
  phoneLocal: "07 9805 0999",
  phoneIntl: "+962 7 9805 0999",
  whatsappNumber: "962798050999",
  address: "Khalil As-Salem St., Amman",
  addressAr: "شارع خليل السالم، عمّان",
  plusCode: "XVW7+2R Amman",
  lat: 31.995044,
  lng: 35.8619666,
  rating: 3.8,
  reviewCount: 645,
  instagram: "https://www.instagram.com/quickmobilejordan1",
  instagramHandle: "@quickmobilejordan1",
  mapsUrl:
    "https://www.google.com/maps/place/Quick+mobile/@31.995044,35.8619666,17z/data=!3m1!4b1!4m6!3m5!1s0x151ca1d1c3e183e1:0x80746ffcc3e28def!8m2!3d31.995044!4d35.8645415!16s%2Fg%2F11d_6_2qtg?hl=en",
  reviewUrl:
    "https://search.google.com/local/writereview?placeid=0x151ca1d1c3e183e1:0x80746ffcc3e28def",
} as const;

/** tel: href — strip everything except a leading "+" and the digits. */
export const telHref = `tel:${facts.phoneIntl.replace(/[^\d+]/g, "")}`;

const waMessageAr = `مرحباً، شفت صفحة ${facts.nameAr} (${facts.name}) على النت وحابب أستفسر عن المتوفر عندكم.`;
const waMessageEn = `مرحباً، شفت صفحة ${facts.name} على النت وحابب أستفسر عن المتوفر عندكم.`;

export const waHref = {
  ar: `https://wa.me/${facts.whatsappNumber}?text=${encodeURIComponent(waMessageAr)}`,
  en: `https://wa.me/${facts.whatsappNumber}?text=${encodeURIComponent(waMessageEn)}`,
} as const;

export const waBase = `https://wa.me/${facts.whatsappNumber}`;

export const mapEmbedSrc = `https://www.google.com/maps?q=${facts.lat},${facts.lng}&output=embed`;

/**
 * hoursRaw from facts.json, parsed once. `open`/`close` are minutes from midnight;
 * `close` past 1440 means it closes after midnight (next calendar day).
 */
export const hours = [
  { dow: 0, en: "Sunday", ar: "الأحد", label: { en: "10 AM – 1 AM", ar: "١٠ ص – ١ ص" }, open: 600, close: 1500 },
  { dow: 1, en: "Monday", ar: "الإثنين", label: { en: "10 AM – 12 AM", ar: "١٠ ص – ١٢ م" }, open: 600, close: 1440 },
  { dow: 2, en: "Tuesday", ar: "الثلاثاء", label: { en: "10 AM – 12 AM", ar: "١٠ ص – ١٢ م" }, open: 600, close: 1440 },
  { dow: 3, en: "Wednesday", ar: "الأربعاء", label: { en: "10 AM – 12 AM", ar: "١٠ ص – ١٢ م" }, open: 600, close: 1440 },
  { dow: 4, en: "Thursday", ar: "الخميس", label: { en: "10 AM – 12 AM", ar: "١٠ ص – ١٢ م" }, open: 600, close: 1440 },
  { dow: 5, en: "Friday", ar: "الجمعة", label: { en: "2 PM – 12 AM", ar: "٢ م – ١٢ م" }, open: 840, close: 1440 },
  { dow: 6, en: "Saturday", ar: "السبت", label: { en: "10 AM – 12:30 AM", ar: "١٠ ص – ١٢:٣٠ ص" }, open: 600, close: 1470 },
] as const;

/** schema.org openingHours, straight from the same parsed rows. */
export const schemaHours = [
  { d: "Sunday", o: "10:00", c: "25:00" },
  { d: "Monday", o: "10:00", c: "24:00" },
  { d: "Tuesday", o: "10:00", c: "24:00" },
  { d: "Wednesday", o: "10:00", c: "24:00" },
  { d: "Thursday", o: "10:00", c: "24:00" },
  { d: "Friday", o: "14:00", c: "24:00" },
  { d: "Saturday", o: "10:00", c: "24:30" },
];

/**
 * GENERIC, category-standard offerings for a cell phone store — the kind of list any
 * customer already assumes. facts.json's menuOrServices is empty, so there are no real
 * line items and therefore NO prices, durations or stock claims anywhere in here.
 */
export const shelves = [
  { icon: "phone", en: "Smartphones — latest models", ar: "هواتف ذكية — أحدث الموديلات" },
  { icon: "case", en: "Phone cases & covers", ar: "جرابات وأغطية حماية" },
  { icon: "cable", en: "Chargers & cables", ar: "شواحن وكيبلات" },
  { icon: "battery", en: "Power banks", ar: "بطاريات متنقلة (باور بانك)" },
  { icon: "shield", en: "Screen protectors & tempered glass", ar: "واقيات شاشة وزجاج محمي" },
  { icon: "buds", en: "Headphones & earbuds", ar: "سماعات لاسلكية وسلكية" },
  { icon: "watch", en: "Smartwatches & wearables", ar: "ساعات ذكية" },
  { icon: "grid", en: "Holders, memory cards & adapters", ar: "حوامل، كروت ذاكرة، ووصلات" },
] as const;

export const nav = [
  { id: "about", en: "The shop", ar: "المحل" },
  { id: "shelves", en: "Shelves", ar: "الرفوف" },
  { id: "trust", en: "Ratings", ar: "التقييم" },
  { id: "tour", en: "Tour", ar: "جولة" },
  { id: "where", en: "Where", ar: "الموقع" },
  { id: "contact", en: "Contact", ar: "تواصل" },
] as const;

type Copy = Record<Lang, string>;

export const t = {
  htmlTitle: {
    ar: `${facts.nameAr} — ${facts.categoryAr} بشارع خليل السالم، عمّان`,
    en: `${facts.name} — cell phone store on Khalil As-Salem St., Amman`,
  } as Copy,
  metaDesc: {
    ar: "كل شي لتلفونك بمحل واحد على شارع خليل السالم بعمّان — أجهزة، جرابات، شواحن، سماعات وساعات ذكية. فاتحين لنص الليل، احكِ معنا واتساب.",
    en: "Everything for your phone under one roof on Khalil As-Salem St., Amman — handsets, cases, chargers, earbuds and smartwatches. Open till midnight. Call or WhatsApp us.",
  } as Copy,

  // ── Hero ────────────────────────────────────────────────────────────
  heroEyebrow: { ar: "عمّان · شارع خليل السالم", en: "Amman · Khalil As-Salem St." } as Copy,
  heroWordA: { ar: "كويك", en: "QUICK" } as Copy,
  heroWordB: { ar: "موبايل", en: "MOBILE" } as Copy,
  heroLede: {
    ar: "كل شي لتلفونك — بشارع خليل السالم، وفاتحين لنص الليل.",
    en: "Everything for your phone — on Khalil As-Salem St., open till midnight.",
  } as Copy,
  heroSub: {
    ar: "جدار إكسسوارات كامل وأحدث الأجهزة. تعال شوف، أو احكِ معنا واتساب.",
    en: "A full accessory wall and the current handset line-up. Come look, or message us.",
  } as Copy,
  ctaCall: { ar: "اتصل فينا", en: "Call us" } as Copy,
  ctaWhats: { ar: "واتساب", en: "WhatsApp" } as Copy,
  ratingChip: { ar: "على جوجل", en: "on Google" } as Copy,
  reviewsWord: { ar: "تقييم", en: "reviews" } as Copy,
  scrollHint: { ar: "انزل", en: "Scroll" } as Copy,

  // ── Open-now chip ───────────────────────────────────────────────────
  openNow: { ar: "فاتحين هلأ", en: "Open now" } as Copy,
  closesAt: { ar: "بنسكّر", en: "closes" } as Copy,
  closedNow: { ar: "مسكّرين هلأ", en: "Closed now" } as Copy,
  opensAt: { ar: "بنفتح", en: "opens" } as Copy,

  // ── About ───────────────────────────────────────────────────────────
  aboutKicker: { ar: "المحل", en: "The shop" } as Copy,
  aboutTitle: { ar: "محل موبايلات على الشارع، مش بروشور.", en: "A phone counter on the street, not a brochure." } as Copy,
  aboutP1: {
    ar: "كويك موبايل محل موبايلات بشارع خليل السالم بعمّان. جدار إكسسوارات كامل — جرابات، كيبلات، شواحن، بطاريات متنقلة — وأحدث الأجهزة بالفترينة.",
    en: "Quick mobile is a cell phone store on Khalil As-Salem Street in Amman. A full accessory wall — cases, cables, chargers, power banks — and the current handsets in the counter.",
  } as Copy,
  aboutP2: {
    ar: "فاتحين سبعة أيام بالأسبوع لوقت متأخر: كل يوم بنسكّر ١٢ بالليل أو بعدها. يعني بعد الدوام وبعد العشا، بتلاقينا.",
    en: "Open seven days a week and open late: every single day we close at midnight or after. After work, after dinner — we're still here.",
  } as Copy,
  aboutP3: {
    ar: "٦٤٥ شخص قيّمونا على جوجل بمعدل ٣٫٨. مش رقم منخبّيه — هو اللي بيحكي عنّا.",
    en: "645 people have rated us on Google, averaging 3.8. That number isn't hidden here — it's the whole pitch.",
  } as Copy,

  // ── Shelves / offering ──────────────────────────────────────────────
  shelvesKicker: { ar: "الرفوف", en: "On the shelves" } as Copy,
  shelvesTitle: { ar: "شو في عنا", en: "What's on the shelves" } as Copy,
  shelvesNote: {
    ar: "جدار إكسسوارات كامل وأحدث الأجهزة — احكِ معنا واتساب تشوف المتوفر اليوم.",
    en: "A full accessory wall plus the current handset line-up — call or WhatsApp us for what's in stock today.",
  } as Copy,
  shelvesAsk: { ar: "اسأل عن المتوفر", en: "Ask what's in stock" } as Copy,

  // ── Trust ───────────────────────────────────────────────────────────
  trustKicker: { ar: "التقييم", en: "The numbers" } as Copy,
  trustTitle: { ar: "الأرقام اللي عنا", en: "What the numbers say" } as Copy,
  statRating: { ar: "تقييم جوجل", en: "Google rating" } as Copy,
  statReviews: { ar: "تقييم على جوجل", en: "Google reviews" } as Copy,
  statLateValue: { ar: "لنص الليل", en: "Till midnight" } as Copy,
  statLate: { ar: "٧ أيام بالأسبوع", en: "7 days a week" } as Copy,
  pride1: { ar: "كل شي لتلفونك بمحل واحد.", en: "Everything for your phone under one roof." } as Copy,
  pride2: {
    ar: "فاتحين لوقت متأخر — بعد الدوام وبعد العشا، بتلاقينا.",
    en: "Open late — after work, after dinner, we're still here.",
  } as Copy,
  pride3: {
    ar: "اسأل قبل ما تشتري — منقلك بالزبط شو بيزبط لجهازك.",
    en: "Ask before you buy — we'll tell you straight what fits your phone.",
  } as Copy,
  proofBand: {
    ar: "٦٤٥ شخص بعمّان قيّمونا ٣٫٨ على جوجل",
    en: "Rated 3.8 by 645 people in Amman",
  } as Copy,
  readReviews: { ar: "اقرأ التقييمات على جوجل", en: "Read the reviews on Google" } as Copy,
  leaveReview: { ar: "اترك تقييم", en: "Leave a review" } as Copy,
  igCaption: { ar: "شوف آخر شي وصل عالمحل", en: "See the latest in store" } as Copy,

  // ── Tour ────────────────────────────────────────────────────────────
  tourKicker: { ar: "جولة", en: "Shop tour" } as Copy,
  tourTitle: { ar: "من جوّا ومن برّا", en: "Inside and out" } as Copy,
  tourNote: {
    ar: "صور حقيقية من المحل. اضغط على أي صورة تكبّرها.",
    en: "Real photos of the shop. Tap any frame to open it.",
  } as Copy,
  close: { ar: "إغلاق", en: "Close" } as Copy,
  prev: { ar: "السابق", en: "Previous" } as Copy,
  next: { ar: "التالي", en: "Next" } as Copy,

  // ── Location ────────────────────────────────────────────────────────
  whereKicker: { ar: "الموقع", en: "Where" } as Copy,
  whereTitle: { ar: "وين بتلاقينا", en: "Find the counter" } as Copy,
  directions: { ar: "افتح الاتجاهات", en: "Get directions" } as Copy,
  plusCodeLabel: { ar: "بلَس كود", en: "Plus Code" } as Copy,
  addressLabel: { ar: "العنوان", en: "Address" } as Copy,

  // ── Contact / footer ────────────────────────────────────────────────
  contactKicker: { ar: "تواصل", en: "Get in touch" } as Copy,
  contactTitle: { ar: "احكِ معنا", en: "Talk to us" } as Copy,
  contactLede: {
    ar: "دقّ أو ابعت واتساب — منردّ عليك ومنقلك شو المتوفر.",
    en: "Call or send a WhatsApp — we'll tell you what's in.",
  } as Copy,
  composerLabel: { ar: "اكتب سؤالك، ومنفتحه بالواتساب", en: "Write your question, we'll open it in WhatsApp" } as Copy,
  composerPlaceholder: {
    ar: "مثلاً: بدي جراب لجهاز…",
    en: "e.g. I need a case for…",
  } as Copy,
  composerSend: { ar: "ابعتها بالواتساب", en: "Send on WhatsApp" } as Copy,
  hoursTitle: { ar: "أوقات الدوام", en: "Opening hours" } as Copy,
  followUs: { ar: "تابعنا", en: "Follow" } as Copy,
  langSwitch: { ar: "EN", en: "ع" } as Copy,
  langSwitchLabel: { ar: "Switch to English", en: "التبديل إلى العربية" } as Copy,
  rights: { ar: "جميع الحقوق محفوظة", en: "All rights reserved" } as Copy,
  toTop: { ar: "لفوق", en: "Top" } as Copy,
};
