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
  /* other endings of an order (not part of the normal steps) */
  endings: [
    { id: "cancelled",  en: "Cancelled",        ar: "ملغي" },
    { id: "return_req", en: "Return requested", ar: "طلب إرجاع" },
    { id: "returned",   en: "Returned",         ar: "تم الإرجاع" }
  ],
  /* products: [English, Arabic, price in AED, icon, optional discount] - discount: { pct, firstN } (firstN = only the first N buyers)
     socials: optional list of the business's social media and website links, e.g. [{ type: "instagram", url: "https://instagram.com/..." }] */
  businesses: [
    { id: "umsaeed", stock: [24, 18, 2, 9], color: "#8a5a1c", owner: "umsaeed", en: "Um Saeed Dates", ar: "تمور أم سعيد", cat: "dates", area: "liwa", whatsapp: "971500000001",
      address: "Mezaira'a, Liwa, near the date market", addressAr: "مزيرعة، ليوا، قرب سوق التمور", map: "https://maps.google.com/?q=Mezairaa+Liwa",
      storyEn: "Family date farm in Liwa for three generations. Khalas and Khenaizi, plus date paste for home cooking.",
      storyAr: "مزرعة نخيل عائلية في ليوا منذ ثلاثة أجيال. خلاص وخنيزي ومعجون تمر للطبخ في البيت.",
      products: [["Khalas dates 1 kg", "تمر خلاص 1 كجم", 45, "🌴", { pct: 10, firstN: 10 }], ["Khenaizi dates 1 kg", "تمر خنيزي 1 كجم", 40, "🌴"], ["Date paste 500 g", "معجون تمر 500 جم", 25, "🫙"], ["Dates with tahini box", "علبة تمر بالطحينة", 55, "🎁"]] },
    { id: "bintsadu", stock: [6, 0, 15], color: "#9b3d2e", owner: "sadu", en: "Bint Al Sadu", ar: "بنت السدو", cat: "crafts", area: "zayed", whatsapp: "971500000002",
      address: "Madinat Zayed, Al Dhafra", addressAr: "مدينة زايد، الظفرة", map: "https://maps.google.com/?q=Madinat+Zayed",
      storyEn: "Hand-woven Sadu cushions, bags and wall pieces made at home in Madinat Zayed.",
      storyAr: "وسائد وحقائب وقطع جدارية من السدو منسوجة يدوياً في البيت بمدينة زايد.",
      products: [["Sadu cushion cover", "غطاء وسادة سدو", 120, "🧶"], ["Sadu tote bag", "حقيبة سدو", 180, "👜"], ["Sadu bookmark set", "فواصل كتب سدو", 35, "🔖"]] },
    { id: "luqaimat", stock: [12, 10, 8], color: "#c8902e", owner: "luqaimat", en: "Bait Al Luqaimat", ar: "بيت اللقيمات", cat: "food", area: "ghayathi", whatsapp: "971500000003",
      address: "Ghayathi, Al Dhafra", addressAr: "غياثي، الظفرة", map: "https://maps.google.com/?q=Ghayathi",
      storyEn: "Fresh luqaimat, balaleet and chebab made to order for gatherings and weddings.",
      storyAr: "لقيمات وبلاليط وجباب طازجة حسب الطلب للعزايم والأعراس.",
      products: [["Luqaimat tray (40 pcs)", "صينية لقيمات (40 حبة)", 60, "🍯"], ["Balaleet tray", "صينية بلاليط", 50, "🍜"], ["Chebab (20 pcs)", "جباب (20 حبة)", 45, "🥞"]] },
    { id: "oudmirfa", stock: [20, 4, 0], color: "#5b3a6b", owner: "oud", en: "Oud Al Mirfa", ar: "عود المرفأ", cat: "perfume", area: "mirfa", whatsapp: "971500000004",
      address: "Al Mirfa, Al Dhafra", addressAr: "المرفأ، الظفرة", map: "https://maps.google.com/?q=Al+Mirfa",
      storyEn: "Home-blended bukhoor and oud oils, packed in gift boxes.",
      storyAr: "بخور ودهن عود ممزوج في البيت ومغلف في علب هدايا.",
      products: [["Bukhoor 100 g", "بخور 100 جم", 70, "🪔"], ["Oud oil 6 ml", "دهن عود 6 مل", 150, "🧴"], ["Gift box", "علبة هدية", 220, "🎁"]] },
    { id: "nahal", stock: [7, 11, 30], color: "#b7791f", owner: "honey", en: "Nahal Al Dhafra", ar: "نحّال الظفرة", cat: "honey", area: "liwa", whatsapp: "971500000005",
      address: "Liwa, Al Dhafra", addressAr: "ليوا، الظفرة", map: "https://maps.google.com/?q=Liwa",
      storyEn: "Sidr and samar honey from our own hives, and fresh camel milk on order.",
      storyAr: "عسل سدر وسمر من خلايانا، وحليب نوق طازج حسب الطلب.",
      products: [["Sidr honey 500 g", "عسل سدر 500 جم", 160, "🍯"], ["Samar honey 500 g", "عسل سمر 500 جم", 120, "🍯"], ["Camel milk 1 L", "حليب نوق 1 لتر", 20, "🥛"]] }
  ],
  /* events at the stalls: live now (start = hours from now) or on a day (0 = today) at an hour, and how long */
  events: [
    { biz: "luqaimat", en: "Fresh luqaimat made live at the stall", ar: "لقيمات طازجة تُحضّر مباشرة في البسطة", fest: "liwa2027", where: "Liwa Village souq, row B", whereAr: "سوق قرية ليوا، الصف ب", start: -0.5, hours: 2 },
    { biz: "bintsadu", en: "Sadu weaving demonstration", ar: "عرض حي لنسج السدو", fest: "liwa2027", where: "Liwa Village souq, crafts corner", whereAr: "سوق قرية ليوا، ركن الحرف", day: 0, hour: 19, hours: 1.5 },
    { biz: "umsaeed", en: "New Khalas harvest: tasting", ar: "حصاد خلاص جديد: تذوق", fest: "liwa2027", where: "Liwa Village souq, row A", whereAr: "سوق قرية ليوا، الصف أ", day: 1, hour: 17, hours: 3 }
  ],
  /* Demo accounts. Saved (password scrambled) in the app's database the first time it opens.
     kind: "buyer" (registered buyer), "owner" (business owner), "manager" (runs a business account for an owner),
     "admin" (many admins, each with a position). The judge account can continue as Admin or as Business owner (Um Saeed Dates). */
  /* festivals and markets. These are REAL festivals with their real names and dates (sources below), but they are NOT registered
     with Zabayen and are not partners. The home businesses shown at each one are TEST data for the prototype.
     The last one ("test: true") is a made-up market that shows how a festival organiser uses Zabayen.
     start / end = first and last day. joined = businesses shown at the festival (test), waiting = businesses that asked to join (test). */
  festivals: [
    { id: "liwa2027", en: "Liwa International Festival 2027", ar: "مهرجان ليوا الدولي 2027", start: "2026-12-11", end: "2027-01-02",
      place: "Liwa desert, around Tal Moreeb, Al Dhafra", placeAr: "صحراء ليوا، حول تل مرعب، الظفرة", emirate: 0, map: "https://maps.google.com/?q=Tal+Moreeb+Liwa",
      hours: "4 pm - 12 am", hoursAr: "٤ عصراً - ١٢ منتصف الليل", fee: "Check the official website for tickets and camps", feeAr: "راجع الموقع الرسمي للتذاكر والمخيمات",
      by: "Department of Culture and Tourism - Abu Dhabi, with Liwa Sports Club and other partners", byAr: "دائرة الثقافة والسياحة - أبوظبي، مع نادي ليوا الرياضي وجهات أخرى",
      about: "23 days of motorsport, heritage, Liwa Village and family fun around Tal Moreeb, the UAE's tallest dune. The Tal Moreeb Car Championship closes it from 30 December to 2 January.",
      aboutAr: "٢٣ يوماً من رياضات المحركات والتراث وقرية ليوا والأنشطة العائلية حول تل مرعب، أعلى كثيب رملي في الإمارات. ويختتم ببطولة تل مرعب للسيارات من ٣٠ ديسمبر إلى ٢ يناير.",
      site: "https://liwainternationalfestival.ae", source: "https://www.wam.ae/en/article/c2szuiq-liwa-international-festival-2027-take-place-dhafra",
      joined: ["umsaeed", "bintsadu", "luqaimat", "nahal"], waiting: ["oudmirfa"] },
    { id: "aldhafra20", en: "Al Dhafra Festival (20th edition)", ar: "مهرجان الظفرة (النسخة العشرون)", start: "2026-10-27", end: "2027-01-13",
      place: "Madinat Zayed finale, with stages in Abu Dhabi and Al Ain", placeAr: "الختام في مدينة زايد، مع مراحل في أبوظبي والعين", emirate: 0, map: "https://maps.google.com/?q=Madinat+Zayed",
      hours: "Times differ by stage", hoursAr: "الأوقات تختلف حسب المرحلة", fee: "Check the official announcements", feeAr: "راجع الإعلانات الرسمية",
      by: "Abu Dhabi Heritage Authority", byAr: "هيئة أبوظبي للتراث",
      about: "The camel Mazayna season with heritage competitions, activities and traditional markets. The Al Dhafra Festival finale in Madinat Zayed runs from 12 to 19 December 2026.",
      aboutAr: "موسم مزاينة الإبل مع مسابقات تراثية وفعاليات وأسواق شعبية. ختام مهرجان الظفرة في مدينة زايد من ١٢ إلى ١٩ ديسمبر ٢٠٢٦.",
      site: "", source: "https://www.wam.ae/en/article/c132qw2-under-patronage-uae-president-20th-dhafra-festival",
      joined: ["umsaeed", "oudmirfa"], waiting: [] },
    { id: "zayedfest", en: "Sheikh Zayed Festival 2026/2027", ar: "مهرجان الشيخ زايد 2026/2027", start: "2026-10-30", end: "2027-03-14",
      place: "Al Wathba, Abu Dhabi", placeAr: "الوثبة، أبوظبي", emirate: 1, map: "https://maps.google.com/?q=Sheikh+Zayed+Festival+Al+Wathba",
      hours: "4 pm - 12 am (1 am at weekends)", hoursAr: "٤ عصراً - ١٢ منتصف الليل (١ صباحاً في نهاية الأسبوع)", fee: "AED 10 entry", feeAr: "الدخول ١٠ دراهم",
      by: "Under the patronage of the UAE President", byAr: "تحت رعاية رئيس الدولة",
      about: "136 days of culture, world pavilions, shows, a floating market and fireworks.", aboutAr: "١٣٦ يوماً من الثقافة والأجنحة العالمية والعروض والسوق العائم والألعاب النارية.",
      site: "https://zayedfestival.ae", source: "https://www.wam.ae/en/article/c2ajes6",
      joined: ["bintsadu", "nahal"], waiting: [] },
    { id: "motndhafra", en: "Mother of the Nation Festival - Al Dhafra", ar: "مهرجان أم الإمارات - الظفرة", start: "2026-11-28", end: "2026-12-02",
      place: "Al Mugheirah Bay, Al Dhafra", placeAr: "خليج المغيرة، الظفرة", emirate: 0, map: "https://maps.google.com/?q=Al+Mugheirah+Bay",
      hours: "Check the official website", hoursAr: "راجع الموقع الرسمي", fee: "Check the official website", feeAr: "راجع الموقع الرسمي",
      by: "Named in honour of Sheikha Fatima bint Mubarak", byAr: "سُمّي تكريماً لسمو الشيخة فاطمة بنت مبارك",
      about: "The festival's 10th season opened in Al Dhafra and Al Ain, then moved to Abu Dhabi city (9 December 2026 - 3 January 2027).", aboutAr: "افتُتح الموسم العاشر في الظفرة والعين، ثم انتقل إلى مدينة أبوظبي (٩ ديسمبر ٢٠٢٦ - ٣ يناير ٢٠٢٧).",
      site: "", source: "https://www.khaleejtimes.com/uae/abu-dhabi-motn-festival-2026-new-season",
      joined: ["luqaimat", "bintsadu"], waiting: [] },
    { id: "liwadates22", en: "Liwa Dates Festival (22nd edition)", ar: "مهرجان ليوا للرطب (النسخة 22)", start: "2026-07-14", end: "2026-07-23",
      place: "Liwa City, Al Dhafra", placeAr: "مدينة ليوا، الظفرة", emirate: 0, map: "https://maps.google.com/?q=Liwa",
      hours: "Ended", hoursAr: "انتهى", fee: "", feeAr: "", by: "Abu Dhabi Heritage Authority", byAr: "هيئة أبوظبي للتراث",
      about: "The rutab (semi-ripe dates) season festival, with 23 competitions for date farmers.", aboutAr: "مهرجان موسم الرطب، مع ٢٣ مسابقة لمزارعي النخيل.",
      site: "", source: "https://www.mediaoffice.abudhabi/en/arts-culture/22nd-liwa-dates-festival-attracts-record-breaking-participation-and-visitor-numbers/",
      joined: ["umsaeed", "nahal"], waiting: [] },
    { id: "liwa2026", en: "Liwa International Festival 2026", ar: "مهرجان ليوا الدولي 2026", start: "2025-12-12", end: "2026-01-03",
      place: "Liwa desert, around Tal Moreeb, Al Dhafra", placeAr: "صحراء ليوا، حول تل مرعب، الظفرة", emirate: 0, map: "https://maps.google.com/?q=Tal+Moreeb+Liwa",
      hours: "Ended", hoursAr: "انتهى", fee: "", feeAr: "", by: "Department of Culture and Tourism - Abu Dhabi", byAr: "دائرة الثقافة والسياحة - أبوظبي",
      about: "Last season's edition: 23 days and more than 700,000 visitors.", aboutAr: "نسخة الموسم الماضي: ٢٣ يوماً وأكثر من ٧٠٠ ألف زائر.",
      site: "", source: "https://www.zawya.com/en/business/travel-and-tourism/liwa-international-festival-2026-welcomes-over-700-000-visitors-ljiu2d4o",
      joined: ["umsaeed", "luqaimat", "bintsadu", "oudmirfa", "nahal"], waiting: [] },
    { id: "testmarket", test: true, en: "Zabayen Home Business Market (test event)", ar: "سوق زباين للمشاريع المنزلية (فعالية تجريبية)", start: "2027-01-22", end: "2027-01-24",
      place: "Madinat Zayed (test venue)", placeAr: "مدينة زايد (مكان تجريبي)", emirate: 0, map: "https://maps.google.com/?q=Madinat+Zayed",
      hours: "4 pm - 10 pm", hoursAr: "٤ عصراً - ١٠ مساءً", fee: "Free entry", feeAr: "الدخول مجاني", stalls: 30, by: "Al Dhafra Events Team (test account)", byAr: "فريق فعاليات الظفرة (حساب تجريبي)",
      about: "A made-up market to show how a festival organiser adds an event on Zabayen and accepts home businesses.", aboutAr: "سوق غير حقيقي لعرض كيف يضيف منظم المهرجان فعاليته في زباين ويقبل المشاريع المنزلية.",
      site: "", source: "", organiser: "organiser", joined: ["luqaimat"], waiting: ["oudmirfa", "nahal"] }
  ],
  demoAccounts: [
    { name: "Yasmin Budaham",   username: "admin",    password: "Admin@2026", kind: "admin", roles: ["admin"], position: "Zabayen founder", biz: ["nahal"] },
    { name: "Aisha (Zabayen support)", username: "support", password: "Support@2026", kind: "support", roles: ["support"], position: "Business support" },
    { name: "Um Saeed",         username: "umsaeed",  password: "Dates@2026", kind: "owner", roles: ["owner"], biz: ["umsaeed"] },
    { name: "Bint Al Sadu",     username: "sadu",     password: "Sadu@2026",  kind: "owner", roles: ["owner"], biz: ["bintsadu"] },
    { name: "Bait Al Luqaimat owner", username: "luqaimat", password: "Luqaimat@2026", kind: "owner", roles: ["owner"], biz: ["luqaimat"] },
    { name: "Oud Al Mirfa owner",     username: "oud",      password: "Oud@2026",      kind: "owner", roles: ["owner"], biz: ["oudmirfa"] },
    { name: "Nahal Al Dhafra owner",  username: "honey",    password: "Honey@2026",    kind: "owner", roles: ["owner"], biz: ["nahal"] },
    { name: "Saeed (manages Um Saeed Dates)", username: "saeed", password: "Manage@2026", kind: "manager", roles: ["manager"], biz: ["umsaeed"], position: "Son of the owner" },
    { name: "Al Dhafra Events Team (example)", username: "organiser", password: "Fest@2026", kind: "organiser", roles: ["organiser"], position: "Festival organiser" },
    { name: "Fatima Al Mansoori", username: "fatima", password: "Buyer@2026", kind: "buyer", roles: ["buyer"], mobile: "0501111111", dob: "1994-12-20", contact: "whatsapp" }
  ]
};
