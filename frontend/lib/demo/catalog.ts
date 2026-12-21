import type { Category, LocalizedText, Product } from "@/lib/api/types";

/**
 * Demo catalog, used when the backend API is unreachable (or DEMO_MODE=true).
 * Lets the site be deployed and browsed as a portfolio piece without a
 * running MongoDB / R2 setup. Shapes match the real API responses exactly,
 * so pages don't need to know which source the data came from.
 *
 * Photos are free stock images from Pexels (https://www.pexels.com/license/),
 * stored locally under /public/products.
 */

const CREATED = "2026-01-01T10:00:00.000Z";

function category(id: string, slug: string, name: LocalizedText): Category {
  return { _id: id, slug, name, createdAt: CREATED, updatedAt: CREATED };
}

export const demoCategories: Category[] = [
  category("demo-cat-tables", "dining-river-tables", {
    en: "River Tables",
    ar: "الطاولات النهرية",
    tr: "Nehir Masaları",
  }),
  category("demo-cat-boards", "serving-trays-boards", {
    en: "Serving Boards & Trays",
    ar: "ألواح وصواني التقديم",
    tr: "Servis Tahtaları & Tepsiler",
  }),
  category("demo-cat-wall-art", "wall-art-geodes", {
    en: "Wall Art & Geodes",
    ar: "لوحات جدارية وجيود",
    tr: "Duvar Sanatı & Jeotlar",
  }),
  category("demo-cat-bar", "home-bar-accents", {
    en: "Home & Bar Accents",
    ar: "إكسسوارات المنزل والبار",
    tr: "Ev & Bar Aksesuarları",
  }),
];

type CategorySlug = (typeof demoCategories)[number]["slug"];

type DemoEntry = {
  slug: string;
  category: CategorySlug;
  name: LocalizedText;
  description: LocalizedText;
};

const entries: DemoEntry[] = [
  // ── River tables & furniture ────────────────────────────────────────────
  {
    slug: "aegean-river-dining-table",
    category: "dining-river-tables",
    name: { en: "Aegean River Dining Table", ar: "طاولة طعام إيجه النهرية", tr: "Ege Nehir Yemek Masası" },
    description: {
      en: "A live-edge slab split by a hand-poured resin river, sanded and sealed over four weeks for a glass-smooth dining surface.",
      ar: "لوح خشبي بحواف طبيعية يشقّه نهر من الراتنج المصبوب يدوياً، صُنفر وخُتم على مدى أربعة أسابيع ليمنح سطح طعام ناعماً كالزجاج.",
      tr: "Elle dökülen reçine nehriyle ikiye ayrılan doğal kenarlı bir kütük; dört hafta boyunca zımparalanıp cam pürüzsüzlüğünde bir yemek yüzeyine dönüştürüldü.",
    },
  },
  {
    slug: "ember-olive-slab-console",
    category: "dining-river-tables",
    name: { en: "Ember Olive Slab Console", ar: "كونسول زيتون إمبر", tr: "Ember Zeytin Konsol" },
    description: {
      en: "Torch-finished olive wood with an amber resin inlay — flame-degassed for crystal clarity and a warm, glowing grain.",
      ar: "خشب زيتون منهى باللهب مع تطعيم من الراتنج الكهرماني، أُزيلت فقاعاته بالنار ليظهر صافياً بعروق دافئة متوهجة.",
      tr: "Alevle işlenmiş zeytin ağacı ve kehribar reçine dolgu; kristal berraklık ve sıcak, parlayan damarlar için alevle gazı alındı.",
    },
  },
  {
    slug: "terra-live-edge-coffee-table",
    category: "dining-river-tables",
    name: { en: "Terra Live-Edge Coffee Table", ar: "طاولة قهوة تيرا بحواف طبيعية", tr: "Terra Doğal Kenarlı Sehpa" },
    description: {
      en: "An organic cross-cut slab that keeps every curve of the original tree, finished in a satin bio-resin coat.",
      ar: "مقطع عرضي عضوي يحافظ على كل انحناءات الشجرة الأصلية، مكسو بطبقة ساتان من الراتنج الحيوي.",
      tr: "Ağacın tüm kıvrımlarını koruyan organik bir kesit; saten biyo-reçine kaplamayla tamamlandı.",
    },
  },
  {
    slug: "mosaic-teak-coffee-table",
    category: "dining-river-tables",
    name: { en: "Mosaic Teak Coffee Table", ar: "طاولة قهوة موزاييك من خشب الساج", tr: "Mozaik Tik Sehpa" },
    description: {
      en: "Reclaimed teak blocks set in clear resin on a blackened-steel X base — a patchwork of tones in one solid top.",
      ar: "قطع ساج معاد تدويرها مثبتة في راتنج شفاف فوق قاعدة فولاذية سوداء على شكل X، فسيفساء من الدرجات في سطح واحد.",
      tr: "Şeffaf reçineye gömülü geri kazanılmış tik blokları, karartılmış çelik X ayak üzerinde; tek bir tablada ton mozaiği.",
    },
  },
  {
    slug: "heritage-banquet-table",
    category: "dining-river-tables",
    name: { en: "Heritage Banquet Table", ar: "طاولة الولائم التراثية", tr: "Miras Ziyafet Masası" },
    description: {
      en: "A long-format pine banquet table seating sixteen, built for restaurants and family gatherings.",
      ar: "طاولة ولائم طويلة من خشب الصنوبر تتسع لستة عشر شخصاً، مصممة للمطاعم والتجمعات العائلية.",
      tr: "On altı kişilik uzun formatlı çam ziyafet masası; restoranlar ve aile buluşmaları için üretildi.",
    },
  },
  {
    slug: "loft-walnut-dining-table",
    category: "dining-river-tables",
    name: { en: "Loft Walnut Dining Table", ar: "طاولة طعام لوفت من خشب الجوز", tr: "Loft Ceviz Yemek Masası" },
    description: {
      en: "Deep-toned black walnut with a hidden resin seam, sized for open-plan loft dining rooms.",
      ar: "خشب جوز أسود داكن مع خط راتنج مخفي، بمقاس يناسب غرف الطعام المفتوحة.",
      tr: "Gizli reçine birleşimli koyu tonlu siyah ceviz; açık planlı loft yemek odaları için ölçülendirildi.",
    },
  },
  {
    slug: "nordic-oak-dining-table",
    category: "dining-river-tables",
    name: { en: "Nordic Oak Dining Table", ar: "طاولة طعام نوردك من خشب البلوط", tr: "Nordik Meşe Yemek Masası" },
    description: {
      en: "Pale European oak with a matte, hard-wearing resin finish and clean Scandinavian lines.",
      ar: "بلوط أوروبي فاتح بطبقة راتنج مطفية مقاومة للاستعمال وخطوط إسكندنافية بسيطة.",
      tr: "Mat ve dayanıklı reçine kaplamalı açık tonlu Avrupa meşesi; sade İskandinav çizgiler.",
    },
  },
  {
    slug: "sunroom-walnut-dining-table",
    category: "dining-river-tables",
    name: { en: "Sunroom Walnut Dining Table", ar: "طاولة طعام صن روم من الجوز", tr: "Kış Bahçesi Ceviz Masa" },
    description: {
      en: "A UV-stable resin coat protects this walnut table from fading in bright, sunlit rooms.",
      ar: "طبقة راتنج مقاومة للأشعة فوق البنفسجية تحمي طاولة الجوز هذه من البهتان في الغرف المشمسة.",
      tr: "UV dayanımlı reçine kaplama, bu ceviz masayı güneş alan odalarda solmaya karşı korur.",
    },
  },
  {
    slug: "halo-round-coffee-table",
    category: "dining-river-tables",
    name: { en: "Halo Round Coffee Table", ar: "طاولة قهوة هالو الدائرية", tr: "Halo Yuvarlak Sehpa" },
    description: {
      en: "A low round table in light ash with a softly radiused edge and a clear protective resin top.",
      ar: "طاولة دائرية منخفضة من خشب الدردار الفاتح بحافة مستديرة ناعمة وسطح راتنج شفاف واقٍ.",
      tr: "Yumuşak yuvarlatılmış kenarlı, şeffaf koruyucu reçine tablalı açık renk dişbudak alçak sehpa.",
    },
  },
  {
    slug: "dune-round-side-table",
    category: "dining-river-tables",
    name: { en: "Dune Round Side Table", ar: "طاولة جانبية ديون الدائرية", tr: "Dune Yuvarlak Yan Sehpa" },
    description: {
      en: "Laminated birch rings reveal a layered, sand-dune pattern around the edge of this side table.",
      ar: "حلقات من خشب البتولا المصفّح تكشف نقشاً متدرجاً يشبه الكثبان الرملية حول حافة هذه الطاولة.",
      tr: "Lamine huş halkaları, bu yan sehpanın kenarında katmanlı bir kum tepesi deseni oluşturur.",
    },
  },
  {
    slug: "twin-tray-nesting-tables",
    category: "dining-river-tables",
    name: { en: "Twin Tray Nesting Tables", ar: "طاولتان متداخلتان بتصميم الصينية", tr: "İkiz Tepsi Zigon Sehpa" },
    description: {
      en: "A pair of raised-rim oak tray tables that nest together — modular accents for living rooms.",
      ar: "زوج من طاولات البلوط بحواف مرتفعة تتداخل معاً، قطع مرنة لغرف المعيشة.",
      tr: "Birbirinin içine geçen, kenarı yükseltilmiş iki meşe tepsi sehpa; oturma odaları için modüler aksesuar.",
    },
  },
  {
    slug: "riverbank-cedar-slab-table",
    category: "dining-river-tables",
    name: { en: "Riverbank Cedar Slab Table", ar: "طاولة ضفة النهر من خشب الأرز", tr: "Nehir Kıyısı Sedir Masa" },
    description: {
      en: "A weather-sealed cedar slab for terraces and gardens, coated in marine-grade epoxy.",
      ar: "لوح أرز مقاوم للعوامل الجوية للتراسات والحدائق، مكسو بإيبوكسي بحري عالي التحمل.",
      tr: "Teraslar ve bahçeler için hava koşullarına dayanıklı sedir kütük; denizcilik sınıfı epoksi kaplamalı.",
    },
  },

  // ── Serving boards & trays ──────────────────────────────────────────────
  {
    slug: "olive-wood-charcuterie-board",
    category: "serving-trays-boards",
    name: { en: "Olive Wood Charcuterie Board", ar: "لوح شاركوتري من خشب الزيتون", tr: "Zeytin Ağacı Şarküteri Tahtası" },
    description: {
      en: "A generous rectangular olive-wood board with a food-safe resin seal, made for cured meats and cheeses.",
      ar: "لوح مستطيل كبير من خشب الزيتون بطبقة راتنج آمنة للطعام، مخصص للحوم المقددة والأجبان.",
      tr: "Gıdaya uygun reçine kaplamalı geniş dikdörtgen zeytin tahtası; şarküteri ve peynirler için.",
    },
  },
  {
    slug: "grand-acacia-grazing-board",
    category: "serving-trays-boards",
    name: { en: "Grand Acacia Grazing Board", ar: "لوح التقديم الكبير من خشب الأكاسيا", tr: "Büyük Akasya Sunum Tahtası" },
    description: {
      en: "An oversized acacia board for entertaining — room for a full grazing spread for ten guests.",
      ar: "لوح أكاسيا كبير للضيافة، يتسع لتشكيلة تقديم كاملة لعشرة ضيوف.",
      tr: "Misafir ağırlamak için büyük boy akasya tahta; on kişilik zengin bir sunuma yer açar.",
    },
  },
  {
    slug: "rustic-walnut-tasting-board",
    category: "serving-trays-boards",
    name: { en: "Rustic Walnut Tasting Board", ar: "لوح التذوق الريفي من الجوز", tr: "Rustik Ceviz Tadım Tahtası" },
    description: {
      en: "Hand-planed walnut with natural saw marks, ideal for wine and cheese tastings.",
      ar: "جوز مسوّى يدوياً مع آثار المنشار الطبيعية، مثالي لجلسات تذوق النبيذ والأجبان.",
      tr: "Doğal testere izleri korunmuş, elle rendelenmiş ceviz; şarap ve peynir tadımları için ideal.",
    },
  },
  {
    slug: "oval-olive-cheese-board",
    category: "serving-trays-boards",
    name: { en: "Oval Olive Cheese Board", ar: "لوح الأجبان البيضاوي من الزيتون", tr: "Oval Zeytin Peynir Tahtası" },
    description: {
      en: "A slim oval board with flowing olive grain — elegant for cheese, honey and nuts.",
      ar: "لوح بيضاوي رفيع بعروق زيتون انسيابية، أنيق لتقديم الأجبان والعسل والمكسرات.",
      tr: "Akışkan zeytin damarlı ince oval tahta; peynir, bal ve kuruyemiş için zarif.",
    },
  },
  {
    slug: "crescent-serving-board",
    category: "serving-trays-boards",
    name: { en: "Crescent Serving Board", ar: "لوح التقديم الهلالي", tr: "Hilal Servis Tahtası" },
    description: {
      en: "A curved crescent-shaped board that frames a marble tabletop beautifully.",
      ar: "لوح منحني على شكل هلال يبرز جمال سطح الطاولة الرخامي.",
      tr: "Mermer masa yüzeyini güzelce çerçeveleyen kavisli hilal formunda tahta.",
    },
  },
  {
    slug: "bamboo-gold-vein-cutting-board",
    category: "serving-trays-boards",
    name: { en: "Bamboo Gold-Vein Cutting Board", ar: "لوح تقطيع من الخيزران بعروق ذهبية", tr: "Altın Damarlı Bambu Kesme Tahtası" },
    description: {
      en: "Dense bamboo with a juice groove and a fine gold-leaf resin vein along one edge.",
      ar: "خيزران كثيف مع مجرى للعصارة وعرق رفيع من الراتنج بورق الذهب على أحد أطرافه.",
      tr: "Meyve suyu oluklu yoğun bambu; bir kenarında ince altın varaklı reçine damarı.",
    },
  },
  {
    slug: "paddle-handle-breakfast-board",
    category: "serving-trays-boards",
    name: { en: "Paddle-Handle Breakfast Board", ar: "لوح الإفطار بمقبض", tr: "Saplı Kahvaltı Tahtası" },
    description: {
      en: "A classic paddle board with a carved handle, for pastries, bread and brunch spreads.",
      ar: "لوح كلاسيكي بمقبض منحوت لتقديم المعجنات والخبز وأطباق الفطور المتأخر.",
      tr: "Oyma saplı klasik kürek tahta; hamur işleri, ekmek ve brunch sunumları için.",
    },
  },
  {
    slug: "long-cherry-cold-cut-board",
    category: "serving-trays-boards",
    name: { en: "Long Cherry Cold-Cut Board", ar: "لوح اللحوم الباردة الطويل من الكرز", tr: "Uzun Kiraz Söğüş Tahtası" },
    description: {
      en: "A long, narrow cherry-wood board sized for slicing and serving salami and cold cuts.",
      ar: "لوح طويل وضيق من خشب الكرز بمقاس مناسب لتقطيع وتقديم السلامي واللحوم الباردة.",
      tr: "Salam ve söğüş dilimlemek ve sunmak için uzun, dar kiraz ağacı tahta.",
    },
  },
  {
    slug: "pedestal-olive-serving-stand",
    category: "serving-trays-boards",
    name: { en: "Pedestal Olive Serving Stand", ar: "حامل تقديم مرتفع من خشب الزيتون", tr: "Ayaklı Zeytin Sunum Standı" },
    description: {
      en: "A round olive board raised on three turned legs — a centerpiece for appetizers.",
      ar: "لوح زيتون دائري مرفوع على ثلاث أرجل مخروطة، قطعة مركزية لتقديم المقبلات.",
      tr: "Üç torna ayak üzerinde yükseltilmiş yuvarlak zeytin tahta; mezeler için merkez parça.",
    },
  },
  {
    slug: "elongated-teak-dessert-trays",
    category: "serving-trays-boards",
    name: { en: "Elongated Teak Dessert Trays", ar: "صواني الحلوى الطويلة من الساج", tr: "Uzun Tik Tatlı Tepsileri" },
    description: {
      en: "Shallow carved teak trays for presenting chocolates, sweets and petit fours.",
      ar: "صوانٍ محفورة ضحلة من الساج لتقديم الشوكولاتة والحلويات والمعجنات الصغيرة.",
      tr: "Çikolata, tatlı ve petifurları sunmak için sığ oyma tik tepsiler.",
    },
  },
  {
    slug: "low-oak-tea-tray",
    category: "serving-trays-boards",
    name: { en: "Low Oak Tea Tray", ar: "صينية الشاي المنخفضة من البلوط", tr: "Alçak Meşe Çay Tepsisi" },
    description: {
      en: "A footed oak tray inspired by Japanese tea service, with finger-jointed corners.",
      ar: "صينية بلوط بأرجل مستوحاة من طقوس الشاي اليابانية، بزوايا معشّقة يدوياً.",
      tr: "Japon çay servisinden esinlenen, parmak geçmeli köşeli ayaklı meşe tepsi.",
    },
  },
  {
    slug: "maple-breakfast-tray",
    category: "serving-trays-boards",
    name: { en: "Maple Breakfast Tray", ar: "صينية الإفطار من القيقب", tr: "Akçaağaç Kahvaltı Tepsisi" },
    description: {
      en: "A light maple tray with raised edges — breakfast in bed, or coffee for two.",
      ar: "صينية قيقب فاتحة بحواف مرتفعة، للفطور في السرير أو القهوة لشخصين.",
      tr: "Kenarları yükseltilmiş açık renk akçaağaç tepsi; yatakta kahvaltı ya da iki kişilik kahve için.",
    },
  },
  {
    slug: "linden-display-tray",
    category: "serving-trays-boards",
    name: { en: "Linden Display Tray", ar: "صينية العرض من خشب الزيزفون", tr: "Ihlamur Sergi Tepsisi" },
    description: {
      en: "A minimalist display tray for side tables — keys, candles or a small vase.",
      ar: "صينية عرض بسيطة للطاولات الجانبية، للمفاتيح أو الشموع أو مزهرية صغيرة.",
      tr: "Yan sehpalar için minimalist sergi tepsisi; anahtar, mum ya da küçük bir vazo için.",
    },
  },
  {
    slug: "walnut-antipasto-platter",
    category: "serving-trays-boards",
    name: { en: "Walnut Antipasto Platter", ar: "طبق المقبلات من خشب الجوز", tr: "Ceviz Antipasto Tabağı" },
    description: {
      en: "A dark walnut platter whose rich tone sets off prosciutto, olives and soft cheeses.",
      ar: "طبق من الجوز الداكن تبرز درجته الغنية ألوان البروشوتو والزيتون والأجبان الطرية.",
      tr: "Zengin koyu tonuyla prosciutto, zeytin ve yumuşak peynirleri öne çıkaran ceviz tabak.",
    },
  },

  // ── Wall art & geodes ───────────────────────────────────────────────────
  {
    slug: "sapphire-geode-wall-panel",
    category: "wall-art-geodes",
    name: { en: "Sapphire Geode Wall Panel", ar: "لوحة جدارية جيود الياقوت الأزرق", tr: "Safir Jeot Duvar Paneli" },
    description: {
      en: "Layered cobalt and turquoise resin around a crushed-glass core, edged in gold leaf.",
      ar: "طبقات من الراتنج الأزرق الكوبالتي والفيروزي حول قلب من الزجاج المسحوق، بحواف من ورق الذهب.",
      tr: "Kırık cam çekirdeğin etrafında katmanlı kobalt ve turkuaz reçine; altın varak kenarlı.",
    },
  },
  {
    slug: "lagoon-geode-centerpiece",
    category: "wall-art-geodes",
    name: { en: "Lagoon Geode Centerpiece", ar: "قطعة جيود اللاجون المركزية", tr: "Lagün Jeot Merkez Parça" },
    description: {
      en: "A freeform geode slice in ocean blues with a clear crystal centre and bronze glitter.",
      ar: "شريحة جيود حرة الشكل بدرجات زرقاء محيطية ومركز كريستالي شفاف ولمعة برونزية.",
      tr: "Okyanus mavisi tonlarda, şeffaf kristal merkezli ve bronz simli serbest formlu jeot dilimi.",
    },
  },
  {
    slug: "cobalt-ring-resin-panel",
    category: "wall-art-geodes",
    name: { en: "Cobalt Ring Resin Panel", ar: "لوحة الحلقة الكوبالتية", tr: "Kobalt Halka Reçine Panel" },
    description: {
      en: "A minimalist ring of deep cobalt resin, poured freehand on a clear acrylic backing.",
      ar: "حلقة بسيطة من الراتنج الكوبالتي العميق، مصبوبة يدوياً على خلفية أكريليك شفافة.",
      tr: "Şeffaf akrilik zemin üzerine serbest elle dökülmüş, derin kobalt reçineden minimalist halka.",
    },
  },
  {
    slug: "amethyst-agate-geode-slab",
    category: "wall-art-geodes",
    name: { en: "Amethyst & Agate Geode Slab", ar: "لوح جيود الجمشت والعقيق", tr: "Ametist & Akik Jeot Levha" },
    description: {
      en: "A natural amethyst geode bordered by banded agate, stabilised in clear resin for wall mounting.",
      ar: "جيود جمشت طبيعي محاط بعقيق مخطط، مثبّت بالراتنج الشفاف ليُعلّق على الجدار.",
      tr: "Bantlı akikle çevrili doğal ametist jeot; duvara asmak için şeffaf reçineyle sabitlendi.",
    },
  },
  {
    slug: "nightfall-amethyst-geode",
    category: "wall-art-geodes",
    name: { en: "Nightfall Amethyst Geode", ar: "جيود الجمشت نايت فول", tr: "Gece Ametist Jeotu" },
    description: {
      en: "A tall standing geode with deep violet crystals, polished and sealed on a resin base.",
      ar: "جيود قائم طويل ببلورات بنفسجية عميقة، مصقول ومثبت على قاعدة من الراتنج.",
      tr: "Derin mor kristalli uzun ayaklı jeot; reçine taban üzerinde parlatılıp mühürlendi.",
    },
  },
  {
    slug: "lilac-crystal-cluster",
    category: "wall-art-geodes",
    name: { en: "Lilac Crystal Cluster", ar: "عنقود الكريستال الليلكي", tr: "Leylak Kristal Küme" },
    description: {
      en: "A sculptural amethyst cluster mounted on a black resin plinth — a statement shelf piece.",
      ar: "عنقود جمشت نحتي مثبت على قاعدة من الراتنج الأسود، قطعة لافتة للرفوف.",
      tr: "Siyah reçine kaide üzerine yerleştirilmiş heykelsi ametist küme; dikkat çekici bir raf objesi.",
    },
  },
  {
    slug: "violet-crystal-wall-panel",
    category: "wall-art-geodes",
    name: { en: "Violet Crystal Wall Panel", ar: "لوحة الكريستال البنفسجي الجدارية", tr: "Mor Kristal Duvar Paneli" },
    description: {
      en: "Real amethyst fragments set edge to edge in resin, catching light like a crystal wall.",
      ar: "شظايا جمشت حقيقية مرصوفة بالراتنج تعكس الضوء كجدار من الكريستال.",
      tr: "Reçineye yan yana gömülmüş gerçek ametist parçaları; ışığı kristal bir duvar gibi yansıtır.",
    },
  },
  {
    slug: "rose-amethyst-panel",
    category: "wall-art-geodes",
    name: { en: "Rose Amethyst Panel", ar: "لوحة الجمشت الوردي", tr: "Pembe Ametist Panel" },
    description: {
      en: "Soft pink and lavender quartz tones in a square panel for bedrooms and lounges.",
      ar: "درجات وردية وخزامية ناعمة من الكوارتز في لوحة مربعة لغرف النوم والصالات.",
      tr: "Yatak odaları ve salonlar için kare panelde yumuşak pembe ve lavanta kuvars tonları.",
    },
  },
  {
    slug: "crimson-tide-fluid-panel",
    category: "wall-art-geodes",
    name: { en: "Crimson Tide Fluid Panel", ar: "لوحة المد القرمزي السائلة", tr: "Kızıl Dalga Akışkan Panel" },
    description: {
      en: "Red and silver pigments swept across white resin in a single, uninterrupted pour.",
      ar: "أصباغ حمراء وفضية منسابة على راتنج أبيض في صبة واحدة متواصلة.",
      tr: "Tek ve kesintisiz bir dökümle beyaz reçine üzerine yayılmış kırmızı ve gümüş pigmentler.",
    },
  },
  {
    slug: "nebula-drift-resin-canvas",
    category: "wall-art-geodes",
    name: { en: "Nebula Drift Resin Canvas", ar: "لوحة السديم الراتنجية", tr: "Nebula Akıntısı Reçine Tuval" },
    description: {
      en: "Swirling cells of charcoal, teal and coral evoke a distant nebula, finished in high gloss.",
      ar: "خلايا دوّامية بالفحمي والأزرق المخضر والمرجاني تستحضر سديماً بعيداً، بلمسة نهائية لامعة.",
      tr: "Kömür, camgöbeği ve mercan renkli girdaplar uzak bir nebulayı andırır; yüksek parlaklıkta bitirildi.",
    },
  },
  {
    slug: "coral-current-fluid-panel",
    category: "wall-art-geodes",
    name: { en: "Coral Current Fluid Panel", ar: "لوحة التيار المرجاني السائلة", tr: "Mercan Akıntısı Akışkan Panel" },
    description: {
      en: "Marbled sky-blue and coral currents, inspired by the shoreline of the Aegean.",
      ar: "تيارات رخامية بالأزرق السماوي والمرجاني، مستوحاة من شواطئ بحر إيجه.",
      tr: "Ege kıyılarından esinlenen mermer desenli gök mavisi ve mercan akıntıları.",
    },
  },

  // ── Home & bar accents ──────────────────────────────────────────────────
  {
    slug: "pressed-blossom-coaster-set",
    category: "home-bar-accents",
    name: { en: "Pressed Blossom Coaster Set", ar: "طقم قواعد أكواب بالزهور المجففة", tr: "Kurutulmuş Çiçek Bardak Altlığı Seti" },
    description: {
      en: "Real pressed flowers suspended in crystal-clear resin, finished with a gold-leaf rim.",
      ar: "زهور حقيقية مجففة معلقة في راتنج شفاف كالكريستال، بحافة من ورق الذهب.",
      tr: "Kristal berraklığında reçinede asılı gerçek kurutulmuş çiçekler; altın varak kenarlı.",
    },
  },
  {
    slug: "honey-amber-coaster-set",
    category: "home-bar-accents",
    name: { en: "Honey Amber Coaster Set", ar: "طقم قواعد أكواب العسل الكهرماني", tr: "Bal Kehribar Bardak Altlığı Seti" },
    description: {
      en: "Warm honeycomb-patterned coasters in amber resin — made for tea and coffee rituals.",
      ar: "قواعد أكواب بنقش خلية النحل من الراتنج الكهرماني الدافئ، لطقوس الشاي والقهوة.",
      tr: "Sıcak kehribar reçineden petek desenli bardak altlıkları; çay ve kahve keyfi için.",
    },
  },
  {
    slug: "stoneware-resin-coaster-stack",
    category: "home-bar-accents",
    name: { en: "Stoneware & Resin Coaster Stack", ar: "مجموعة قواعد الخزف والراتنج", tr: "Taş Seramik & Reçine Altlık Seti" },
    description: {
      en: "Square stoneware coasters with marbled resin inlays, stacked on a matching round tray.",
      ar: "قواعد مربعة من الخزف الحجري مع تطعيمات راتنج رخامية، مرصوفة على صينية دائرية متناسقة.",
      tr: "Mermer desenli reçine dolgulu kare taş seramik altlıklar; uyumlu yuvarlak tepsi üzerinde.",
    },
  },
  {
    slug: "walnut-decanter-tray",
    category: "home-bar-accents",
    name: { en: "Walnut Decanter Tray", ar: "صينية الدورق من خشب الجوز", tr: "Ceviz Sürahi Tepsisi" },
    description: {
      en: "A slim walnut tray with a resin-lined well that keeps decanters and tasting glasses steady.",
      ar: "صينية جوز رفيعة بتجويف مبطن بالراتنج يثبّت الدوارق وكؤوس التذوق.",
      tr: "Sürahi ve tadım kadehlerini sabit tutan reçine kaplı yuvalı ince ceviz tepsi.",
    },
  },
  {
    slug: "smoked-oak-bar-set",
    category: "home-bar-accents",
    name: { en: "Smoked Oak Bar Set", ar: "طقم البار من البلوط المدخّن", tr: "Füme Meşe Bar Seti" },
    description: {
      en: "A smoked-oak bar top with a matching mat and coaster — a home-bar centrepiece.",
      ar: "سطح بار من البلوط المدخن مع مفرش وقاعدة متناسقين، قطعة مركزية للبار المنزلي.",
      tr: "Uyumlu bar matı ve altlıkla füme meşe bar tablası; ev barının merkez parçası.",
    },
  },
  {
    slug: "oak-whisky-plank",
    category: "home-bar-accents",
    name: { en: "Oak Whisky Plank", ar: "لوح الويسكي من البلوط", tr: "Meşe Viski Tahtası" },
    description: {
      en: "A rough-sawn oak plank with a sealed resin surface, for serving a single glass in style.",
      ar: "لوح بلوط خشن القطع بسطح راتنج مختوم، لتقديم كأس واحدة بأناقة.",
      tr: "Mühürlü reçine yüzeyli kaba kesim meşe tahta; tek bir kadehi şıkça sunmak için.",
    },
  },
  {
    slug: "onyx-resin-whisky-coaster",
    category: "home-bar-accents",
    name: { en: "Onyx Resin Whisky Coaster", ar: "قاعدة كأس أونيكس من الراتنج", tr: "Oniks Reçine Viski Altlığı" },
    description: {
      en: "A heavy black resin coaster that glows under low bar lighting.",
      ar: "قاعدة كأس ثقيلة من الراتنج الأسود تتوهج تحت إضاءة البار الخافتة.",
      tr: "Loş bar ışığında parıldayan ağır siyah reçine bardak altlığı.",
    },
  },
  {
    slug: "bar-flight-serving-paddle",
    category: "home-bar-accents",
    name: { en: "Bar Flight Serving Paddle", ar: "لوح تقديم التذوق للبار", tr: "Bar Tadım Servis Tahtası" },
    description: {
      en: "A long walnut-and-resin paddle with recessed rings for serving tasting flights.",
      ar: "لوح طويل من الجوز والراتنج بحلقات غائرة لتقديم مجموعات التذوق.",
      tr: "Tadım setleri sunmak için gömme halkalı uzun ceviz ve reçine servis tahtası.",
    },
  },
  {
    slug: "olive-wood-glass-rest",
    category: "home-bar-accents",
    name: { en: "Olive Wood Glass Rest", ar: "قاعدة الكأس من خشب الزيتون", tr: "Zeytin Ağacı Kadeh Altlığı" },
    description: {
      en: "An end-grain olive wood rest with a clear resin top, for side tables and bars.",
      ar: "قاعدة من مقطع خشب الزيتون العرضي بسطح راتنج شفاف، للطاولات الجانبية والبارات.",
      tr: "Şeffaf reçine yüzeyli, enine kesit zeytin ağacı altlık; yan sehpalar ve barlar için.",
    },
  },
  {
    slug: "burl-resin-guitar-body",
    category: "home-bar-accents",
    name: { en: "Burl & Resin Guitar Body", ar: "جسم غيتار من العقد الخشبية والراتنج", tr: "Kök Ceviz & Reçine Gitar Gövdesi" },
    description: {
      en: "A one-off commission: an electric guitar body cast from burl wood and smoky resin.",
      ar: "طلب خاص فريد: جسم غيتار كهربائي مصبوب من عقد الخشب والراتنج الدخاني.",
      tr: "Tek seferlik özel sipariş: kök ağaç ve dumanlı reçineden dökülmüş elektro gitar gövdesi.",
    },
  },
];

const categoryBySlug = new Map(demoCategories.map((c) => [c.slug, c]));

// Newest first, like the API's default sort — each entry gets a timestamp
// one hour older than the previous one.
export const demoProducts: Product[] = entries.map((entry, index) => {
  const timestamp = new Date(Date.parse("2026-12-01T12:00:00.000Z") - index * 3_600_000).toISOString();
  return {
    _id: `demo-${entry.slug}`,
    slug: entry.slug,
    name: entry.name,
    description: entry.description,
    images: [{ key: `products/${entry.slug}.jpg`, url: `/products/${entry.slug}.jpg` }],
    category: categoryBySlug.get(entry.category)!,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
});
