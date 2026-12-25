// Catalogue for the Mahek Sarees app prototype.
// Photos come from public/images in this repo. Names, prices and fabric notes are placeholders
// until the app reads the real catalogue from the shop's API.

const SHOP = {
  name: "Mahek Sarees",
  tagline: "Wear your style",
  city: "Indore",
  address: "38 Khajanchi Market, opposite Porwal showroom, near Jagdish Dulha House, Indore",
  hours: "Monday to Saturday, 10 am to 10 pm",
  phone: "+91 525 523 5687",
  email: "info@maheksarees.com",
  freeDeliveryAbove: 500,
};

const CATEGORIES = [
  { id: "saree", name: "Sarees", img: "s1a" },
  { id: "banarasi", name: "Banarasi sarees", img: "s2a" },
  { id: "lehenga", name: "Lehengas", img: "l3a" },
  { id: "bridal", name: "Bridal lehengas", img: "l1a" },
  { id: "poshak", name: "Rajputi poshak", img: "r2a" },
  { id: "suit", name: "Suits", img: "suits" },
  { id: "kurta", name: "Kurtas", img: "su2" },
  { id: "blouse", name: "Blouses", img: "b1a" },
];

const OCCASIONS = [
  { id: "wedding", name: "Wedding", img: "l1d" },
  { id: "sangeet", name: "Sangeet", img: "l4b" },
  { id: "festive", name: "Festive", img: "l6a" },
  { id: "everyday", name: "Everyday", img: "su3" },
];

const SIZES = ["S", "M", "L", "XL", "XXL"];

const PRODUCTS = [
  { id: "l1", cat: "bridal", name: "Rani Pink Bridal Lehenga", price: 48500, mrp: 56000, imgs: ["l1a", "l1b", "l1c", "l1d", "l1e"],
    colour: "Rani pink", fabric: "Raw silk lehenga, net dupatta", work: "Zardozi and sequin handwork", occ: ["wedding"], isNew: true, loved: true,
    includes: "Lehenga, blouse and dupatta" },
  { id: "l3", cat: "lehenga", name: "Lilac Thread Work Lehenga", price: 28500, mrp: 32000, imgs: ["l3a", "l3b"],
    colour: "Lilac", fabric: "Net lehenga with soft net dupatta", work: "Resham thread and sequin work", occ: ["sangeet", "wedding"], isNew: true, loved: true,
    includes: "Lehenga, blouse and dupatta" },
  { id: "s1", cat: "saree", name: "Emerald Silk Saree", price: 6499, mrp: 7500, imgs: ["s1a"],
    colour: "Emerald green", fabric: "Silk with zari border", work: "Woven zari", occ: ["festive", "wedding"], isNew: true, loved: true,
    includes: "Saree with unstitched blouse piece", free: true },
  { id: "l4", cat: "lehenga", name: "Gold Cape Lehenga", price: 31000, mrp: 31000, imgs: ["l4a", "l4b"],
    colour: "Antique gold", fabric: "Net with shimmer lining", work: "Cutdana and sequin work", occ: ["sangeet"], isNew: true,
    includes: "Lehenga, blouse and cape dupatta" },
  { id: "s2", cat: "banarasi", name: "Navy Banarasi Silk Saree", price: 8999, mrp: 8999, imgs: ["s2a"],
    colour: "Navy blue", fabric: "Banarasi silk", work: "Woven gold zari butis", occ: ["festive", "wedding"], loved: true,
    includes: "Saree with unstitched blouse piece", free: true },
  { id: "l5", cat: "bridal", name: "Peacock Blue Bridal Lehenga", price: 45000, mrp: 52000, imgs: ["l5a", "l5b"],
    colour: "Peacock blue", fabric: "Velvet lehenga, net dupatta", work: "Zari and dabka handwork", occ: ["wedding"],
    includes: "Lehenga, blouse and dupatta" },
  { id: "r2", cat: "poshak", name: "Bandhani Rajputi Poshak", price: 11800, mrp: 13500, imgs: ["r2a", "r2b"],
    colour: "Maroon and orange", fabric: "Georgette with gota border", work: "Bandhani with gota patti", occ: ["festive"], isNew: true, loved: true,
    includes: "Kurti, kanchli, ghagra and odhni" },
  { id: "l6", cat: "lehenga", name: "Ivory and Red Patchwork Lehenga", price: 26500, mrp: 26500, imgs: ["l6a", "l6b"],
    colour: "Ivory and red", fabric: "Silk blend, net dupatta", work: "Patchwork with thread embroidery", occ: ["festive", "sangeet"],
    includes: "Lehenga, blouse and dupatta" },
  { id: "l2", cat: "bridal", name: "Red and Gold Bridal Lehenga", price: 42000, mrp: 42000, imgs: ["l2a"],
    colour: "Red and gold", fabric: "Net with silk lining", work: "Zari and stone work", occ: ["wedding"],
    includes: "Lehenga, blouse and dupatta" },
  { id: "su1", cat: "suit", name: "Grey Embroidered Suit Set", price: 3299, mrp: 3299, imgs: ["su1"],
    colour: "Grey", fabric: "Cotton blend", work: "Thread embroidery", occ: ["everyday", "festive"],
    includes: "Kurta, trousers and dupatta" },
  { id: "b1", cat: "blouse", name: "Rani Pink Tie Back Blouse", price: 3200, mrp: 3200, imgs: ["b1a", "b3a"],
    colour: "Rani pink", fabric: "Raw silk", work: "Zardozi handwork", occ: ["wedding", "festive"], isNew: true,
    includes: "One stitched blouse" },
  { id: "l8", cat: "lehenga", name: "Pink Festive Lehenga", price: 18500, mrp: 21000, imgs: ["l8a"],
    colour: "Pink", fabric: "Silk", work: "Zari weave", occ: ["festive", "sangeet"],
    includes: "Lehenga, blouse and dupatta" },
  { id: "su3", cat: "suit", name: "Mustard Floral Suit Set", price: 3499, mrp: 3499, imgs: ["su3"],
    colour: "Mustard", fabric: "Lawn cotton", work: "Floral print with embroidery", occ: ["everyday"], loved: true,
    includes: "Kurta, trousers and dupatta" },
  { id: "k1", cat: "kurta", name: "Blue Printed Kurta", price: 2899, mrp: 3400, imgs: ["su2"],
    colour: "Blue", fabric: "Cotton", work: "Print with thread embroidery", occ: ["everyday"],
    includes: "One kurta" },
  { id: "r1", cat: "poshak", name: "Royal Red Rajputi Poshak", price: 14500, mrp: 14500, imgs: ["r1a"],
    colour: "Red", fabric: "Pure georgette", work: "Zari and gota patti", occ: ["wedding", "festive"],
    includes: "Kurti, kanchli, ghagra and odhni" },
  { id: "b2", cat: "blouse", name: "Gold Cape Blouse", price: 3800, mrp: 3800, imgs: ["b2a"],
    colour: "Antique gold", fabric: "Net with lining", work: "Cutdana and sequin work", occ: ["sangeet"],
    includes: "One stitched blouse with cape" },
  { id: "l9", cat: "bridal", name: "Maroon Heritage Bridal Lehenga", price: 54000, mrp: 54000, imgs: ["l9a"],
    colour: "Maroon", fabric: "Velvet and silk", work: "Zardozi handwork", occ: ["wedding"],
    includes: "Lehenga, blouse and dupatta" },
  { id: "b4", cat: "blouse", name: "Antique Gold Full Sleeve Blouse", price: 2900, mrp: 2900, imgs: ["b4a"],
    colour: "Antique gold", fabric: "Net with silk lining", work: "Sequin and zari work", occ: ["wedding", "festive"],
    includes: "One stitched blouse" },
];

const STATES = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal"];
