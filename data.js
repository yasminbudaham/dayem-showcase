/* Zabayen data: business categories, areas, order statuses, example businesses, events and demo accounts.
   The businesses below are EXAMPLES for the prototype. Real Al Dhafra home businesses will be added soon.
   Edit this file to add your own. */
const ZABAYEN = {
  categories: {
    dates:   { en: "Dates and sweets",    ar: "تمور وحلويات",      icon: "🌴" },
    food:    { en: "Home food",           ar: "أكل بيت",           icon: "🍲" },
    crafts:  { en: "Sadu and crafts",     ar: "سدو وحرف يدوية",    icon: "🧶" },
    perfume: { en: "Oud and bukhoor",     ar: "عود وبخور",         icon: "🪔" },
    honey:   { en: "Honey and camel milk",ar: "عسل وحليب نوق",     icon: "🍯" },
    gifts:   { en: "Handmade gifts and stationery", ar: "هدايا يدوية وقرطاسية", icon: "🎁" }
  },
  areas: { liwa: { en: "Liwa", ar: "ليوا" }, zayed: { en: "Madinat Zayed", ar: "مدينة زايد" }, ghayathi: { en: "Ghayathi", ar: "غياثي" }, mirfa: { en: "Mirfa", ar: "المرفأ" }, ruwais: { en: "Ruwais", ar: "الرويس" }, other: { en: "Other UAE (guest seller)", ar: "إمارة أخرى (بائع ضيف)" } },
  emirates: [["Abu Dhabi (Al Dhafra)", "أبوظبي (الظفرة)"], ["Abu Dhabi city", "مدينة أبوظبي"], ["Al Ain", "العين"], ["Dubai", "دبي"], ["Sharjah", "الشارقة"], ["Ajman", "عجمان"], ["Umm Al Quwain", "أم القيوين"], ["Ras Al Khaimah", "رأس الخيمة"], ["Fujairah", "الفجيرة"]],
  status: [
    { id: "sent",      en: "Order sent",                  ar: "تم إرسال الطلب" },
    { id: "confirmed", en: "Confirmed by the business",   ar: "أكّده صاحب المشروع" },
    { id: "ready",     en: "Ready / on the way",          ar: "جاهز / في الطريق" },
    { id: "done",      en: "Delivered",                   ar: "تم التسليم" }
  ],
  /* products: [English, Arabic, price in AED, icon, optional discount] - discount: { pct, firstN } (firstN = only the first N buyers)
     socials: optional list of the business's social media and website links, e.g. [{ type: "instagram", url: "https://instagram.com/..." }] */
  businesses: [
    { id: "umsaeed", owner: "umsaeed", en: "Um Saeed Dates", ar: "تمور أم سعيد", cat: "dates", area: "liwa", whatsapp: "971500000001",
      address: "Mezaira'a, Liwa, near the date market", addressAr: "مزيرعة، ليوا، قرب سوق التمور", map: "https://maps.google.com/?q=Mezairaa+Liwa",
      storyEn: "Family date farm in Liwa for three generations. Khalas and Khenaizi, plus date paste for home cooking.",
      storyAr: "مزرعة نخيل عائلية في ليوا منذ ثلاثة أجيال. خلاص وخنيزي ومعجون تمر للطبخ في البيت.",
      products: [["Khalas dates 1 kg", "تمر خلاص 1 كجم", 45, "🌴", { pct: 10, firstN: 10 }], ["Khenaizi dates 1 kg", "تمر خنيزي 1 كجم", 40, "🌴"], ["Date paste 500 g", "معجون تمر 500 جم", 25, "🫙"], ["Dates with tahini box", "علبة تمر بالطحينة", 55, "🎁"]] },
    { id: "bintsadu", owner: "sadu", en: "Bint Al Sadu", ar: "بنت السدو", cat: "crafts", area: "zayed", whatsapp: "971500000002",
      address: "Madinat Zayed, Al Dhafra", addressAr: "مدينة زايد، الظفرة", map: "https://maps.google.com/?q=Madinat+Zayed",
      storyEn: "Hand-woven Sadu cushions, bags and wall pieces made at home in Madinat Zayed.",
      storyAr: "وسائد وحقائب وقطع جدارية من السدو منسوجة يدوياً في البيت بمدينة زايد.",
      products: [["Sadu cushion cover", "غطاء وسادة سدو", 120, "🧶"], ["Sadu tote bag", "حقيبة سدو", 180, "👜"], ["Sadu bookmark set", "فواصل كتب سدو", 35, "🔖"]] },
    { id: "luqaimat", owner: "luqaimat", en: "Bait Al Luqaimat", ar: "بيت اللقيمات", cat: "food", area: "ghayathi", whatsapp: "971500000003",
      address: "Ghayathi, Al Dhafra", addressAr: "غياثي، الظفرة", map: "https://maps.google.com/?q=Ghayathi",
      storyEn: "Fresh luqaimat, balaleet and chebab made to order for gatherings and weddings.",
      storyAr: "لقيمات وبلاليط وجباب طازجة حسب الطلب للعزايم والأعراس.",
      products: [["Luqaimat tray (40 pcs)", "صينية لقيمات (40 حبة)", 60, "🍯"], ["Balaleet tray", "صينية بلاليط", 50, "🍜"], ["Chebab (20 pcs)", "جباب (20 حبة)", 45, "🥞"]] },
    { id: "oudmirfa", owner: "oud", en: "Oud Al Mirfa", ar: "عود المرفأ", cat: "perfume", area: "mirfa", whatsapp: "971500000004",
      address: "Al Mirfa, Al Dhafra", addressAr: "المرفأ، الظفرة", map: "https://maps.google.com/?q=Al+Mirfa",
      storyEn: "Home-blended bukhoor and oud oils, packed in gift boxes.",
      storyAr: "بخور ودهن عود ممزوج في البيت ومغلف في علب هدايا.",
      products: [["Bukhoor 100 g", "بخور 100 جم", 70, "🪔"], ["Oud oil 6 ml", "دهن عود 6 مل", 150, "🧴"], ["Gift box", "علبة هدية", 220, "🎁"]] },
    { id: "nahal", owner: "honey", en: "Nahal Al Dhafra", ar: "نحّال الظفرة", cat: "honey", area: "liwa", whatsapp: "971500000005",
      address: "Liwa, Al Dhafra", addressAr: "ليوا، الظفرة", map: "https://maps.google.com/?q=Liwa",
      storyEn: "Sidr and samar honey from our own hives, and fresh camel milk on order.",
      storyAr: "عسل سدر وسمر من خلايانا، وحليب نوق طازج حسب الطلب.",
      products: [["Sidr honey 500 g", "عسل سدر 500 جم", 160, "🍯"], ["Samar honey 500 g", "عسل سمر 500 جم", 120, "🍯"], ["Camel milk 1 L", "حليب نوق 1 لتر", 20, "🥛"]] }
  ],
  /* events at the stalls: live now (start = hours from now) or on a day (0 = today) at an hour, and how long */
  events: [
    { biz: "luqaimat", en: "Fresh luqaimat made live at the stall", ar: "لقيمات طازجة تُحضّر مباشرة في البسطة", fest: "wintersouq", where: "Liwa Village souq, row B", whereAr: "سوق قرية ليوا، الصف ب", start: -0.5, hours: 2 },
    { biz: "bintsadu", en: "Sadu weaving demonstration", ar: "عرض حي لنسج السدو", fest: "wintersouq", where: "Liwa Village souq, crafts corner", whereAr: "سوق قرية ليوا، ركن الحرف", day: 0, hour: 19, hours: 1.5 },
    { biz: "umsaeed", en: "New Khalas harvest: tasting", ar: "حصاد خلاص جديد: تذوق", fest: "wintersouq", where: "Liwa Village souq, row A", whereAr: "سوق قرية ليوا، الصف أ", day: 1, hour: 17, hours: 3 }
  ],
  /* Demo accounts. Saved (password scrambled) in the app's database the first time it opens.
     kind: "buyer" (registered buyer), "owner" (business owner), "manager" (runs a business account for an owner),
     "admin" (many admins, each with a position). The judge account can continue as Admin or as Business owner (Um Saeed Dates). */
  /* festivals and markets (made-up examples for the prototype). startDay = days from today (negative = already started), days = how long it runs.
     joined = businesses already accepted by the organiser, waiting = businesses that asked to join */
  festivals: [
    { id: "wintersouq", en: "Al Dhafra Winter Souq", ar: "سوق الظفرة الشتوي", place: "Liwa Village area, Liwa", placeAr: "منطقة قرية ليوا، ليوا", emirate: 0, map: "https://maps.google.com/?q=Liwa+Village+Liwa",
      startDay: -6, days: 32, hours: "4 pm - 11 pm daily", hoursAr: "يومياً ٤ عصراً - ١١ مساءً", stalls: 60, fee: "Free entry", feeAr: "الدخول مجاني",
      about: "Home businesses from across Al Dhafra: dates, sadu crafts, oud, honey and fresh luqaimat, with live demonstrations every evening.", aboutAr: "مشاريع منزلية من كل الظفرة: تمور وسدو وعود وعسل ولقيمات طازجة، مع عروض حية كل مساء.",
      joined: ["umsaeed", "bintsadu", "luqaimat", "nahal"], waiting: ["oudmirfa"] },
    { id: "heritagenights", en: "Madinat Zayed Heritage Nights", ar: "ليالي التراث في مدينة زايد", place: "Madinat Zayed, near the heritage village", placeAr: "مدينة زايد، قرب القرية التراثية", emirate: 0, map: "https://maps.google.com/?q=Madinat+Zayed",
      startDay: 9, days: 10, hours: "5 pm - 12 am", hoursAr: "٥ مساءً - ١٢ منتصف الليل", stalls: 35, fee: "Free entry", feeAr: "الدخول مجاني",
      about: "Ten nights of folk music, traditional food and handmade gifts. Registration is open for home businesses.", aboutAr: "عشر ليالٍ من الفنون الشعبية والأكل الشعبي والهدايا اليدوية. التسجيل مفتوح للمشاريع المنزلية.",
      joined: ["umsaeed"], waiting: [] },
    { id: "mirfasea", en: "Mirfa Sea Breeze Market", ar: "سوق نسيم البحر في المرفأ", place: "Mirfa corniche", placeAr: "كورنيش المرفأ", emirate: 0, map: "https://maps.google.com/?q=Mirfa+Corniche",
      startDay: 38, days: 3, hours: "3 pm - 10 pm", hoursAr: "٣ عصراً - ١٠ مساءً", stalls: 25, fee: "Free entry", feeAr: "الدخول مجاني",
      about: "A weekend seaside market for families, with oud, perfumes, sweets and kids' crafts.", aboutAr: "سوق عائلي على البحر في نهاية الأسبوع: عود وعطور وحلويات وحرف للأطفال.",
      joined: [], waiting: [] },
    { id: "ruwaisfair", en: "Ruwais Family Fair", ar: "معرض الرويس العائلي", place: "Ruwais community park", placeAr: "حديقة الرويس العامة", emirate: 0, map: "https://maps.google.com/?q=Ruwais",
      startDay: -45, days: 4, hours: "4 pm - 10 pm", hoursAr: "٤ عصراً - ١٠ مساءً", stalls: 20, fee: "Free entry", feeAr: "الدخول مجاني",
      about: "A family weekend with food stalls and games. Ended: see who was there and order from them now.", aboutAr: "نهاية أسبوع عائلية مع بسطات أكل وألعاب. انتهى: شوف من كان موجوداً واطلب منه الآن.",
      joined: ["luqaimat", "bintsadu"], waiting: [] }
  ],
  demoAccounts: [
    { name: "Yasmin Budaham",   username: "admin",    password: "Admin@2026", kind: "admin", roles: ["admin"], position: "Zabayen founder" },
    { name: "Aisha (Zabayen support)", username: "support", password: "Support@2026", kind: "admin", roles: ["admin"], position: "Business support" },
    { name: "Um Saeed",         username: "umsaeed",  password: "Dates@2026", kind: "owner", roles: ["owner"], biz: ["umsaeed"] },
    { name: "Bint Al Sadu",     username: "sadu",     password: "Sadu@2026",  kind: "owner", roles: ["owner"], biz: ["bintsadu"] },
    { name: "Saeed (manages Um Saeed Dates)", username: "saeed", password: "Manage@2026", kind: "manager", roles: ["manager"], biz: ["umsaeed"], position: "Son of the owner" },
    { name: "Al Dhafra Events Team (example)", username: "organiser", password: "Fest@2026", kind: "organiser", roles: ["organiser"], position: "Festival organiser" },
    { name: "Fatima Al Mansoori", username: "fatima", password: "Buyer@2026", kind: "buyer", roles: ["buyer"], mobile: "0501111111", dob: "1994-12-20", contact: "whatsapp" }
  ]
};
