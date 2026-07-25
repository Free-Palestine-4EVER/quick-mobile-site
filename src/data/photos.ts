// Single shallow module that owns every relative path back to the project-root ./photos/ folder.
// Every component imports from here so no component has to count ../ segments itself.
import photo1 from "../../photos/photo-1.jpg";
import photo2 from "../../photos/photo-2.jpg";
import photo3 from "../../photos/photo-3.jpg";
import photo4 from "../../photos/photo-4.jpg";
import photo5 from "../../photos/photo-5.jpg";
import photo6 from "../../photos/photo-6.jpg";
import photo7 from "../../photos/photo-7.jpg";
import photo8 from "../../photos/photo-8.jpg";
import photo9 from "../../photos/photo-9.jpg";

export type Lang = "ar" | "en";

export type Shot = {
  src: ImageMetadata;
  alt: Record<Lang, string>;
  /** portrait | landscape — drives which bento slot the tile is allowed to take */
  orient: "portrait" | "landscape";
};

/** Alt text written from what each frame actually shows — no invented products, no prices. */
export const shots = {
  streetSign: {
    src: photo1,
    orient: "landscape",
    alt: {
      en: "Quick mobile's silver sequin facade panel with illuminated QUICK MOBILE lettering and the red Q, seen from Khalil As-Salem Street in Amman",
      ar: "واجهة كويك موبايل الفضية مع حروف QUICK MOBILE المضيئة وحرف الـ Q الأحمر، من شارع خليل السالم بعمّان",
    },
  },
  counterWall: {
    src: photo2,
    orient: "portrait",
    alt: {
      en: "Inside Quick mobile: earbuds, chargers and power banks hung in rows above a glass display counter",
      ar: "من داخل كويك موبايل: سماعات وشواحن وبطاريات متنقلة معلّقة بصفوف فوق فترينة زجاجية",
    },
  },
  redWall: {
    src: photo3,
    orient: "landscape",
    alt: {
      en: "The red accessory wall at Quick mobile, shelved with phone cases, cables, chargers and covers",
      ar: "جدار الإكسسوارات الأحمر بكويك موبايل، رفوف مليانة جرابات وكيبلات وشواحن وأغطية",
    },
  },
  brandBay: {
    src: photo4,
    orient: "landscape",
    alt: {
      en: "A branded accessory bay inside Quick mobile with smartwatches, earbuds, car holders and cables on lit shelves",
      ar: "ركن إكسسوارات داخل كويك موبايل فيه ساعات ذكية وسماعات وحوامل سيارة وكيبلات على رفوف مضاءة",
    },
  },
  frontDesk: {
    src: photo5,
    orient: "portrait",
    alt: {
      en: "Quick mobile's black storefront with the big red neon Q, staff standing at the counter just inside the open glass doors",
      ar: "واجهة كويك موبايل السودا مع حرف Q النيون الأحمر، والموظفين واقفين عند الكاونتر خلف الأبواب الزجاجية المفتوحة",
    },
  },
  honorFront: {
    src: photo6,
    orient: "portrait",
    alt: {
      en: "A Quick mobile branch under a dark canopy with the red Q mark, lit shelves visible through the glass front",
      ar: "فرع كويك موبايل تحت مظلة داكنة مع علامة الـ Q الحمرا، والرفوف المضاءة باينة من الواجهة الزجاجية",
    },
  },
  nightNeon: {
    src: photo7,
    orient: "portrait",
    alt: {
      en: "Quick mobile at night: the red neon Q and QUICK MOBILE sign glowing above an open, brightly lit shop floor",
      ar: "كويك موبايل بالليل: حرف Q النيون الأحمر ولوحة QUICK MOBILE مضويين فوق محل مفتوح ومضاء",
    },
  },
  slatFront: {
    src: photo8,
    orient: "portrait",
    alt: {
      en: "Quick mobile shopfront with the red Q on a slatted black canopy and a full-height glass entrance",
      ar: "واجهة كويك موبايل مع حرف Q الأحمر على مظلة سودا مشرّحة ومدخل زجاجي بارتفاع كامل",
    },
  },
  nightStreet: {
    src: photo9,
    orient: "landscape",
    alt: {
      en: "A phone shop lit up after dark on the street, accessory racks stocked floor to ceiling behind the glass",
      ar: "محل موبايلات مضوّي بالليل على الشارع، ورفوف الإكسسوارات مليانة من الأرض للسقف ورا الزجاج",
    },
  },
} satisfies Record<string, Shot>;

/**
 * Bento running order for the shop-tour mosaic. The span sequence is chosen so
 * the 9 tiles tile the grid exactly — at 4 columns AND at 2 columns — with no
 * auto-placement holes:
 *   4-col: [2x2][1x2][1][1] / [2x1][1][1] / [2x1][2x1]
 *   2-col: [2x2] / [1x2][1][1] / [2x1] / [1][1] / [2x1] / [2x1]
 */
export const bento = [
  { key: "redWall", span: "anchor" }, // the red accessory wall — the anchor frame
  { key: "nightNeon", span: "tall" },
  { key: "counterWall", span: "small" },
  { key: "slatFront", span: "small" },
  { key: "streetSign", span: "wide" },
  { key: "frontDesk", span: "small" },
  { key: "honorFront", span: "small" },
  { key: "brandBay", span: "wide" },
  { key: "nightStreet", span: "wide" },
] as const;
