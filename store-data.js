/* =====================================================================================
   SHANTI INTERIOR: SIRF YAHI FILE EDIT KARNI HAI (products, price, photos, WhatsApp number)
   - Notepad mein kholo, sirf "quotes" ke andar ka text ya number badlo, save karo.
   - Comma , bracket { } [ ] aur quotes " " delete mat karna.
   ===================================================================================== */
window.SHANTI = {

  /* ---------- 1) SETTINGS ---------- */
  orderNumber: "919569390204",                    // Shop ke orders is WhatsApp par aayenge (91 + 10 digit, bina + ya space)
  shopName: "S.S Hardware & Modular, Raebareli",
  productsPerLoad: 8,                             // Shop mein ek baar mein kitne products dikhein. Baaki "Show more" se khulenge.

  /* ---------- 2) PRODUCTS: koi limit nahi, 10, 20, 100, jitne chaho ----------

     NAYA PRODUCT ADD KARNA:
     Neeche wala poora block copy karo, "NAYA PRODUCT IS LINE KE UPAR" wali line ke upar paste karo, phir badlo:

     {
       id: "door-closer-100",                           alag naam, bina space (do products ka id same nahi hona chahiye)
       name: "Door Closer 100 kg",                      product ka naam
       category: "Door Closer",                         naya category likhoge to naya filter button khud ban jayega
       price: 1200,                                     sirf number. Price nahi dikhana to  null  likho
       unit: "piece",                                   piece / pair / set
       img: "assets/products/door-closer-100.jpg",      photo  assets/products  folder mein daalo, naam bilkul same rakho
       desc: "Ek line ka description.",
       details: ["Point 1", "Point 2"],                 product kholne par ye points dikhte hain
       sample: false                                    true = "Sample" ka tag dikhega, false = nahi dikhega
     },
  */
  products: [

    {
      id: "dc-65",
      name: "Door Closer 65 kg",
      category: "Door Closer",
      price: 9999,
      unit: "piece",
      img: "assets/products/door-closer.jpg",
      desc: "Medium duty hydraulic door closer for home doors.",
      details: ["Suitable for doors up to 65 kg", "Adjustable closing speed", "Screws and arm included"],
      sample: true
    },

    {
      id: "dc-80",
      name: "Door Closer 80 kg",
      category: "Door Closer",
      price: 650,
      unit: "piece",
      img: "assets/products/sample-door-closer.svg",
      desc: "Heavy duty door closer for office and shop doors.",
      details: ["Suitable for doors up to 80 kg", "Hold-open option", "Silver finish"],
      sample: true
    },

    {
      id: "chit-4",
      name: "Chitkani 4 inch SS",
      category: "Chitkani",
      price: 60,
      unit: "piece",
      img: "assets/products/sample-chitkani.svg",
      desc: "Stainless steel chitkani for doors and windows.",
      details: ["Size: 4 inch", "Material: stainless steel", "Rust resistant"],
      sample: true
    },

    {
      id: "kundi-6",
      name: "Kundi 6 inch",
      category: "Kundi",
      price: 70,
      unit: "piece",
      img: "assets/products/sample-kundi.svg",
      desc: "Strong kundi for gates and cupboards.",
      details: ["Size: 6 inch", "Padlock compatible"],
      sample: true
    },

    {
      id: "ch-18",
      name: "Soft Close Channel 18 inch",
      category: "Modular",
      price: 380,
      unit: "pair",
      img: "assets/products/sample-channel.svg",
      desc: "Soft close drawer channel for modular kitchens.",
      details: ["Size: 18 inch", "Full extension", "Soft close"],
      sample: true
    },

    {
      id: "hinge-sc",
      name: "Soft Close Hinge",
      category: "Modular",
      price: 85,
      unit: "piece",
      img: "assets/products/sample-hinge.svg",
      desc: "Clip-on soft close cabinet hinge.",
      details: ["Full overlay", "Adjustable"],
      sample: true
    },

    {
      id: "handle-wd",
      name: "Wardrobe Handle 8 inch",
      category: "Modular",
      price: 110,
      unit: "piece",
      img: "assets/products/sample-handle.svg",
      desc: "Modern wardrobe and kitchen handle.",
      details: ["Length: 8 inch", "Matt black finish"],
      sample: true
    },

    {
      id: "belan-12",
      name: "Belan Bar 12 inch",
      category: "Belan",
      price: 120,
      unit: "piece",
      img: "assets/products/sample-belan.svg",
      desc: "Belan bar with a smooth finish.",
      details: ["Length: 12 inch"],
      sample: true
    },

    {
      id: "chit-6",
      name: "Chitkani 6 inch SS",
      category: "Chitkani",
      price: 95,
      unit: "piece",
      img: "assets/products/sample-chitkani.svg",
      desc: "Longer chitkani for wooden and metal doors.",
      details: ["Size: 6 inch", "Material: stainless steel"],
      sample: true
    },

    {
      id: "kundi-8",
      name: "Heavy Kundi 8 inch",
      category: "Kundi",
      price: 140,
      unit: "piece",
      img: "assets/products/sample-kundi.svg",
      desc: "Heavy duty kundi for main gates.",
      details: ["Size: 8 inch", "Thick body"],
      sample: true
    },

    {
      id: "ch-20",
      name: "Telescopic Channel 20 inch",
      category: "Modular",
      price: 260,
      unit: "pair",
      img: "assets/products/sample-channel.svg",
      desc: "Telescopic channel for wardrobes and drawers.",
      details: ["Size: 20 inch", "Load capacity up to 25 kg"],
      sample: true
    },

    {
      id: "belan-18",
      name: "Belan Bar 18 inch",
      category: "Belan",
      price: null,
      unit: "piece",
      img: "assets/products/sample-belan.svg",
      desc: "Price depends on the finish. Message us for a quote.",
      details: ["Length: 18 inch"],
      sample: true
    },

    /* ▲▲▲ NAYA PRODUCT IS LINE KE UPAR PASTE KARO ▲▲▲ */
  ],

  /* ---------- 3) OUR WORK PHOTOS: koi limit nahi ----------
     Photo  assets/work  folder mein daalo aur ek line add karo.
     inspiration: true  likhne se photo par "Inspiration" label aayega (jo aapka apna kaam nahi hai uske liye). */
  gallery: [
    { file: "design-33.webp", type: "Office" },
    { file: "design-01.webp", type: "Ceiling" },
    { file: "design-40.webp", type: "Living & walls" },
    { file: "design-22.webp", type: "Kitchen" },
    { file: "design-09.webp", type: "Wardrobe" },
    { file: "design-28.webp", type: "Bedroom" },
    { file: "design-16.webp", type: "Living & walls" },
    { file: "design-03.webp", type: "Ceiling" },
    { file: "design-35.webp", type: "Office" },
    { file: "design-21.webp", type: "Kitchen", inspiration: true },
    { file: "design-06.webp", type: "Bedroom" },
    { file: "design-39.webp", type: "Living & walls" },
    { file: "design-07.webp", type: "Ceiling" },
    { file: "design-08.webp", type: "Office", inspiration: true },
    { file: "design-45.webp", type: "Wardrobe" },
    { file: "design-25.webp", type: "Kitchen" },
    { file: "design-10.webp", type: "Bedroom", inspiration: true },
    { file: "design-38.webp", type: "Living & walls" },
    { file: "design-02.webp", type: "Ceiling" },
    { file: "design-24.webp", type: "Kitchen" },
    { file: "design-44.webp", type: "Wardrobe" },
    { file: "design-34.webp", type: "Office" },
    { file: "design-12.webp", type: "Living & walls", inspiration: true },
    { file: "design-31.webp", type: "Bedroom" },
    { file: "design-26.webp", type: "Kitchen" },
    { file: "design-20.webp", type: "Living & walls", inspiration: true },
    { file: "design-41.webp", type: "Wardrobe" },
    { file: "design-32.webp", type: "Office" },
    { file: "design-23.webp", type: "Kitchen" },
    { file: "design-27.webp", type: "Bedroom", inspiration: true },
    { file: "design-42.webp", type: "Wardrobe" },
    { file: "design-29.webp", type: "Bedroom" },
    { file: "design-19.webp", type: "Living & walls", inspiration: true },
    { file: "design-30.webp", type: "Bedroom" },
    /* ▲▲▲ NAYI PHOTO IS LINE KE UPAR ADD KARO, example:  { file: "design-46.jpg", type: "Kitchen" },  ▲▲▲ */
  ],

  /* ---------- 4) GOOGLE MAPS REVIEWS ---------- */
  reviews: [
    { name: "Lucky Gupta", text: "Good works jis trh se kaam ko dikhaya jata h usi trh se kaam ko krte h. Inke kaam sabhi trh se professional and staff be…" },
    { name: "Ankita Singh", text: "The overall execution of our modern bedroom and wardrobe units was neat and clean. The carpenter and site team did a wonderful job. Communication…" },
    { name: "Mohit Kumar", text: "Very nice" },
    { name: "Sona Wati Maurya", text: "Thank you so much Shanti interior great and excellent services…" },
    { name: "Sunny0830 Pagani12hura", text: "Shanti Interiors did a beautiful job within our budget. The best part was that they listened to and understood our requirements well…" },
    { name: "Anurag Maurya", text: "Proper work and professional services" },
    { name: "Pooja Maurya", text: "Excellent works the service provider is done for my all work properly and early time… Thank you so much SHANTI INTERIOR" },
    { name: "Piyush Shukla", text: "Best interior work sabse sasta aur sabse achcha kam rate mein achcha interior sa" },
    { name: "Prachi Singh", text: "Everything is good 😊" }
  ]
};
