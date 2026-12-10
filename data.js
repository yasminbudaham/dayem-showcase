/* Dayem data: producers (home and family businesses), categories, order statuses and demo accounts.
   Edit this file to add your own producers and products. */
const DAYEM = {
  categories: {
    dates:   { en: "Dates and sweets",    ar: "تمور وحلويات",      icon: "🌴" },
    food:    { en: "Home food",           ar: "أكل بيت",           icon: "🍲" },
    crafts:  { en: "Sadu and crafts",     ar: "سدو وحرف يدوية",    icon: "🧶" },
    perfume: { en: "Oud and bukhoor",     ar: "عود وبخور",         icon: "🪔" },
    honey:   { en: "Honey and camel milk",ar: "عسل وحليب نوق",     icon: "🍯" }
  },
  areas: { liwa: { en: "Liwa", ar: "ليوا" }, zayed: { en: "Madinat Zayed", ar: "مدينة زايد" }, ghayathi: { en: "Ghayathi", ar: "غياثي" }, mirfa: { en: "Mirfa", ar: "المرفأ" }, ruwais: { en: "Ruwais", ar: "الرويس" } },
  status: [
    { id: "sent",      en: "Order sent",           ar: "تم إرسال الطلب" },
    { id: "confirmed", en: "Confirmed by producer", ar: "أكّده المنتج" },
    { id: "ready",     en: "Ready / on the way",    ar: "جاهز / في الطريق" },
    { id: "done",      en: "Delivered",             ar: "تم التسليم" }
  ],
  producers: [
    { id: "umsaeed", owner: "umsaeed", en: "Um Saeed Dates", ar: "تمور أم سعيد", cat: "dates", area: "liwa", whatsapp: "971500000001",
      storyEn: "Family date farm in Liwa for three generations. Khalas and Khenaizi, plus date paste for home cooking.",
      storyAr: "مزرعة نخيل عائلية في ليوا منذ ثلاثة أجيال. خلاص وخنيزي ومعجون تمر للطبخ في البيت.",
      products: [["Khalas dates 1 kg", "تمر خلاص 1 كجم", 45, "🌴"], ["Khenaizi dates 1 kg", "تمر خنيزي 1 كجم", 40, "🌴"], ["Date paste 500 g", "معجون تمر 500 جم", 25, "🫙"], ["Dates with tahini box", "علبة تمر بالطحينة", 55, "🎁"]] },
    { id: "bintsadu", owner: "sadu", en: "Bint Al Sadu", ar: "بنت السدو", cat: "crafts", area: "zayed", whatsapp: "971500000002",
      storyEn: "Hand-woven Sadu cushions, bags and wall pieces made at home in Madinat Zayed.",
      storyAr: "وسائد وحقائب وقطع جدارية من السدو منسوجة يدوياً في البيت بمدينة زايد.",
      products: [["Sadu cushion cover", "غطاء وسادة سدو", 120, "🧶"], ["Sadu tote bag", "حقيبة سدو", 180, "👜"], ["Sadu bookmark set", "فواصل كتب سدو", 35, "🔖"]] },
    { id: "luqaimat", owner: "luqaimat", en: "Bait Al Luqaimat", ar: "بيت اللقيمات", cat: "food", area: "ghayathi", whatsapp: "971500000003",
      storyEn: "Fresh luqaimat, balaleet and chebab made to order for gatherings and weddings.",
      storyAr: "لقيمات وبلاليط وجباب طازجة حسب الطلب للعزايم والأعراس.",
      products: [["Luqaimat tray (40 pcs)", "صينية لقيمات (40 حبة)", 60, "🍯"], ["Balaleet tray", "صينية بلاليط", 50, "🍜"], ["Chebab (20 pcs)", "جباب (20 حبة)", 45, "🥞"]] },
    { id: "oudmirfa", owner: "oud", en: "Oud Al Mirfa", ar: "عود المرفأ", cat: "perfume", area: "mirfa", whatsapp: "971500000004",
      storyEn: "Home-blended bukhoor and oud oils, packed in gift boxes.",
      storyAr: "بخور ودهن عود ممزوج في البيت ومغلف في علب هدايا.",
      products: [["Bukhoor 100 g", "بخور 100 جم", 70, "🪔"], ["Oud oil 6 ml", "دهن عود 6 مل", 150, "🧴"], ["Gift box", "علبة هدية", 220, "🎁"]] },
    { id: "nahal", owner: "honey", en: "Nahal Al Dhafra", ar: "نحّال الظفرة", cat: "honey", area: "liwa", whatsapp: "971500000005",
      storyEn: "Sidr and samar honey from our own hives, and fresh camel milk on order.",
      storyAr: "عسل سدر وسمر من خلايانا، وحليب نوق طازج حسب الطلب.",
      products: [["Sidr honey 500 g", "عسل سدر 500 جم", 160, "🍯"], ["Samar honey 500 g", "عسل سمر 500 جم", 120, "🍯"], ["Camel milk 1 L", "حليب نوق 1 لتر", 20, "🥛"]] }
  ],
  /* Demo accounts. Saved (password scrambled) in the app's database the first time it opens.
     roles: "producer" = home business owner, "admin" = admin. After login a pop-up asks which one to continue as. */
  demoAccounts: [
    { name: "Judge (demo)",  username: "judge",   password: "Judge@2026", roles: ["admin", "producer"], producer: "umsaeed" },
    { name: "Dayem Admin",   username: "admin",   password: "Admin@2026", roles: ["admin"] },
    { name: "Um Saeed",      username: "umsaeed", password: "Dates@2026", roles: ["producer"], producer: "umsaeed" },
    { name: "Bint Al Sadu",  username: "sadu",    password: "Sadu@2026",  roles: ["producer"], producer: "bintsadu" }
  ]
};
