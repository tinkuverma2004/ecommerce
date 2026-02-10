let products = [
  {
    name: "Abstract Print Shirt",
    priceWithDiscount: 99,
    priceWithoutDiscount: 129,
    discountPercent: 23,
    description: "Relaxed-fit shirt with abstract print, camp collar, and short sleeves.",
    colors: [{ colorName: "Multicolor", colorCode: "#AABBCC", stock: 12 }],
    sizes: [{ size: "S", priceIncrease: 10, stock: 8 },
      { size: "M", priceIncrease: 10, stock: 8 },
      { size: "L", priceIncrease: 10, stock: 8 }
    ],
    img: ["https://m.media-amazon.com/images/I/71IJunEgJzL._SY879_.jpg",
      "https://images.meesho.com/images/products/568967064/qmnjj_512.avif?width=512",
      "https://images.meesho.com/images/products/568967064/n09qr_512.avif?width=512",
      "https://images.meesho.com/images/products/568967064/vlljk_512.avif?width=512"

    ],
    category: "Men's Wear",
    subCategory: "Casual Shirts",
    fabric: "Cotton Blend",
    slug: "abstract-print-shirt"
  },
  {
    name: "Floral Kurti",
    priceWithDiscount: 799,
    priceWithoutDiscount: 999,
    discountPercent: 20,
    description: "Elegant floral kurti with 3/4 sleeves and side slit.",
    colors: [{ colorName: "Peach", colorCode: "#FFDAB9", stock: 10 }],
    sizes: [{ size: "S", priceIncrease: 20, stock: 4 },
      { size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://m.media-amazon.com/images/I/61zYeJ27oGL._SY879_.jpg",
      "https://images.meesho.com/images/products/460692622/lmyki_512.avif?width=512",
      "https://images.meesho.com/images/products/460692622/ymduh_512.avif?width=512",
      "https://images.meesho.com/images/products/460692622/tvqwn_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Ethnic",
    fabric: "Rayon",
    slug: "floral-kurti"
  },
  {
    name: "Denim Jacket",
    priceWithDiscount: 149,
    priceWithoutDiscount: 199,
    discountPercent: 25,
    description: "Classic blue denim jacket with button-up front and chest pockets.",
    colors: [{ colorName: "Blue", colorCode: "#1E3A8A", stock: 15 }],
    sizes: [{ size: "S", priceIncrease: 15, stock: 6 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://m.media-amazon.com/images/I/61niwVtU7kL._SX679_.jpg",
      "https://images.meesho.com/images/products/610610099/20mym_512.avif?width=512",
      "https://images.meesho.com/images/products/610610099/i70yu_512.avif?width=512",
      "https://images.meesho.com/images/products/610610099/ivzk8_512.avif?width=512"
    ],
    category: "Men's Wear",
    subCategory: "Outerwear",
    fabric: "Denim",
    slug: "denim-jacket"
  },
  {
    name: "Pleated Midi Skirt",
    priceWithDiscount: 59,
    priceWithoutDiscount: 79,
    discountPercent: 25,
    description: "Flowy pleated midi skirt with elastic waistband for comfort.",
    colors: [{ colorName: "Burgundy", colorCode: "#800020", stock: 9 }],
    sizes: [{ size: "S", priceIncrease: 10, stock: 5 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/131005014/vmawl_512.avif?width=512",
      "https://images.meesho.com/images/products/131005014/wizgd_512.avif?width=512",
      "https://images.meesho.com/images/products/131005014/xlrcf_512.avif?width=512",
      "https://images.meesho.com/images/products/131005014/ww2hh_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Skirts",
    fabric: "Polyester",
    slug: "pleated-midi-skirt"
  },
  {
    name: "Graphic Hoodie",
    priceWithDiscount: 129,
    priceWithoutDiscount: 159,
    discountPercent: 19,
    description: "Soft cotton hoodie with graphic print and kangaroo pocket.",
    colors: [{ colorName: "Black", colorCode: "#000000", stock: 18 }],
    sizes: [{ size: "S", priceIncrease: 15, stock: 7 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/576133421/3wyup_512.avif?width=512",
      "https://images.meesho.com/images/products/576133421/shluw_512.avif?width=512",
      "https://images.meesho.com/images/products/576133421/xeplp_512.avif?width=512",
      "https://images.meesho.com/images/products/576133421/neowl_512.avif?width=512"
    ],
    category: "Men's Wear",
    subCategory: "Hoodies",
    fabric: "Cotton Fleece",
    slug: "graphic-hoodie"
  },
  {
    name: "Silk Saree",
    priceWithDiscount: 2499,
    priceWithoutDiscount: 2999,
    discountPercent: 17,
    description: "Traditional silk saree with zari border and pallu detailing.",
    colors: [{ colorName: "Maroon", colorCode: "#800000", stock: 5 }],
    sizes: [{ size: "S", priceIncrease: 0, stock: 5 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/544281585/m1gfy_512.avif?width=512",
      "https://images.meesho.com/images/products/544281585/gz4ib_512.avif?width=512",
      'https://images.meesho.com/images/products/544281585/qrdw7_512.avif?width=512',
      "https://images.meesho.com/images/products/544281585/uphoj_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Ethnic",
    fabric: "Pure Silk",
    slug: "silk-saree"
  },
  {
    name: "Slim Fit Jeans",
    priceWithDiscount: 119,
    priceWithoutDiscount: 149,
    discountPercent: 20,
    description: "Slim-fit stretch jeans with classic five-pocket styling.",
    colors: [{ colorName: "Dark Blue", colorCode: "#0A2342", stock: 14 }],
    sizes: [{ size: "S", priceIncrease: 0, stock: 10 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/369894631/grty0_512.avif?width=512",
      "https://images.meesho.com/images/products/369894631/lpliy_512.avif?width=512",
      "https://images.meesho.com/images/products/369894631/y1gtw_512.avif?width=512",
      "https://images.meesho.com/images/products/369894631/706tc_512.avif?width=512"
    ],
    category: "Men's Wear",
    subCategory: "Jeans",
    fabric: "Denim Stretch",
    slug: "slim-fit-jeans"
  },
  {
    name: "Ankle Boots",
    priceWithDiscount: 189,
    priceWithoutDiscount: 229,
    discountPercent: 17,
    description: "Stylish ankle boots with side zipper and block heel.",
    colors: [{ colorName: "Brown", colorCode: "#5C4033", stock: 8 }],
    sizes: [{ size: "S", priceIncrease: 0, stock: 4 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/485657037/vmg1v_512.avif?width=512",
      "https://images.meesho.com/images/products/485657037/brwaj_512.avif?width=512",
      "https://images.meesho.com/images/products/485657037/qfqcp_512.avif?width=512",
      "https://images.meesho.com/images/products/485657037/nyows_512.avif?width=512"
    ],
    category: "Women's Footwear",
    subCategory: "Boots",
    fabric: "Leather",
    slug: "ankle-boots"
  },
  {
    name: "Classic Polo T-Shirt",
    priceWithDiscount: 79,
    priceWithoutDiscount: 99,
    discountPercent: 20,
    description: "Cotton polo T-shirt with embroidered logo and ribbed collar.",
    colors: [{ colorName: "White", colorCode: "#FFFFFF", stock: 20 }],
    sizes: [{ size: "S", priceIncrease: 5, stock: 10 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/598446921/qrbib_512.avif?width=512",
      "https://images.meesho.com/images/products/598446921/swi3c_512.avif?width=512",
      "https://images.meesho.com/images/products/598446921/nrmdx_512.avif?width=512",
      "https://images.meesho.com/images/products/598446921/9fyph_512.avif?width=512"
    ],
    category: "Men's Wear",
    subCategory: "T-Shirts",
    fabric: "Cotton",
    slug: "classic-polo-tshirt"
  },
  {
    name: "Embroidered Dupatta",
    priceWithDiscount: 499,
    priceWithoutDiscount: 599,
    discountPercent: 17,
    description: "Lightweight chiffon dupatta with golden thread embroidery.",
    colors: [{ colorName: "Ivory", colorCode: "#FFFFF0", stock: 12 }],
    sizes: [{ size: "S", priceIncrease: 0, stock: 12 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/367070906/x833p_512.avif?width=512",
      "https://images.meesho.com/images/products/367070906/eztp5_512.avif?width=512",
      "https://images.meesho.com/images/products/367070906/deyoh_512.avif?width=512",
      "https://images.meesho.com/images/products/367070906/oiicj_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Accessories",
    fabric: "Chiffon",
    slug: "embroidered-dupatta"
  },
  {
    name: "Linen Blend Trousers",
    priceWithDiscount: 139,
    priceWithoutDiscount: 169,
    discountPercent: 18,
    description: "Lightweight linen-blend trousers with side pockets and tapered fit.",
    colors: [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 10, stock: 6 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://m.media-amazon.com/images/I/51b3bcIVSzL._SY879_.jpg",
      "https://m.media-amazon.com/images/I/71kEAAxgd+L._SY879_.jpg",
      "https://m.media-amazon.com/images/I/71YUN+tU2VL._SY879_.jpg",
      "https://m.media-amazon.com/images/I/61dLU0NI8LL._SY879_.jpg"
    ],
    category: "Men's Wear",
    subCategory: "Pants",
    fabric: "Linen Blend",
    slug: "linen-blend-trousers"
  },
  {
    name: "Cotton Anarkali Suit",
    priceWithDiscount: 2199,
    priceWithoutDiscount: 2599,
    discountPercent: 15,
    description: "Flared cotton anarkali suit with intricate block prints and dupatta.",
    colors: [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 30, stock: 3 }
      ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://m.media-amazon.com/images/I/71NTc4YjOrL._SY879_.jpg",
      "https://m.media-amazon.com/images/I/81e13welNjL._SY879_.jpg",
      "https://m.media-amazon.com/images/I/71M6arSEZKL._SY879_.jpg",
      "https://m.media-amazon.com/images/I/81k30meohQL._SY879_.jpg"
    ],
    category: "Women's Wear",
    subCategory: "Ethnic",
    fabric: "Pure Cotton",
    slug: "cotton-anarkali-suit"
  },
  {
    name: "Leather Wallet",
    priceWithDiscount: 69,
    priceWithoutDiscount: 89,
    discountPercent: 22,
    description: "Compact bi-fold wallet crafted from genuine leather.",
    colors: [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 0, stock: 25 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/164339621/umerg_512.avif?width=512",
      "https://images.meesho.com/images/products/164339621/3qqmu_512.avif?width=512",
      "https://images.meesho.com/images/products/164339621/zzmn6_512.avif?width=512",
      "https://images.meesho.com/images/products/164339621/5zekx_512.avif?width=512"
    ],
    category: "Accessories",
    subCategory: "Wallets",
    fabric: "Genuine Leather",
    slug: "leather-wallet"
  },
  {
    name: "Printed Maxi Dress",
    priceWithDiscount: 1299,
    priceWithoutDiscount: 1599,
    discountPercent: 19,
    description: "Full-length printed maxi dress with gathered waist and puff sleeves.",
    colors:  [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 15, stock: 4 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/610994919/iysoo_512.avif?width=512",
      "https://images.meesho.com/images/products/610994919/wr2zd_512.avif?width=512",
      "https://images.meesho.com/images/products/610994919/af6qb_512.avif?width=512",
      "https://images.meesho.com/images/products/610994919/ybnzl_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Dresses",
    fabric: "Viscose",
    slug: "printed-maxi-dress"
  },
  {
    name: "Sports Running Shoes",
    priceWithDiscount: 249,
    priceWithoutDiscount: 299,
    discountPercent: 17,
    description: "Lightweight mesh running shoes with cushioned sole for comfort.",
    colors: [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 0, stock: 6 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/539244586/t7gpi_512.avif?width=512",
      "https://images.meesho.com/images/products/539244586/vhqsy_512.avif?width=512",
      "https://images.meesho.com/images/products/539244586/obfp2_512.avif?width=512",
      "https://images.meesho.com/images/products/539244586/b1dgr_512.avif?width=512"
    ],
    category: "Men's Footwear",
    subCategory: "Sports Shoes",
    fabric: "Mesh",
    slug: "sports-running-shoes"
  },
  {
    name: "Chiffon Blouse",
    priceWithDiscount: 89,
    priceWithoutDiscount: 119,
    discountPercent: 25,
    description: "Semi-sheer chiffon blouse with pleated front and button cuffs.",
    colors: [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 10, stock: 5 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/425045850/rsbpa_512.avif?width=512",
      "https://images.meesho.com/images/products/425045850/jp0rk_512.avif?width=512",
      "https://images.meesho.com/images/products/425045850/odi07_512.avif?width=512",
      "https://images.meesho.com/images/products/425045850/yolra_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Tops",
    fabric: "Chiffon",
    slug: "chiffon-blouse"
  },
  {
    name: "Casual Sneakers",
    priceWithDiscount: 159,
    priceWithoutDiscount: 199,
    discountPercent: 20,
    description: "Everyday lace-up sneakers with rubber sole and cushioned footbed.",
    colors:  [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 0, stock: 8 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/488391392/piutw_512.avif?width=512",
      "https://images.meesho.com/images/products/488391392/57gmb_512.avif?width=512",
      "https://images.meesho.com/images/products/488391392/2yetn_512.avif?width=512",
      "https://images.meesho.com/images/products/488391392/mp2ld_512.avif?width=512"
    ],
    category: "Men's Footwear",
    subCategory: "Casual Shoes",
    fabric: "Canvas",
    slug: "casual-sneakers"
  },
  {
    name: "Embroidered Lehenga",
    priceWithDiscount: 4599,
    priceWithoutDiscount: 5299,
    discountPercent: 13,
    description: "Designer lehenga with sequins embroidery and matching blouse piece.",
    colors:  [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 0, stock: 4 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/544411590/nggnt_512.avif?width=512",
      "https://images.meesho.com/images/products/544411590/5fval_512.avif?width=512",
      "https://images.meesho.com/images/products/544411590/mckl6_512.avif?width=512",
      "https://images.meesho.com/images/products/544411590/oge4o_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Ethnic",
    fabric: "Georgette",
    slug: "embroidered-lehenga"
  },
  {
    name: "Cotton Shorts",
    priceWithDiscount: 59,
    priceWithoutDiscount: 79,
    discountPercent: 25,
    description: "Casual cotton shorts with drawstring waistband and side pockets.",
    colors: [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 5, stock: 7 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/394878737/lemrt_512.avif?width=512",
      "https://images.meesho.com/images/products/394878737/lemrt_512.avif?width=512",
      "https://images.meesho.com/images/products/394878737/lemrt_512.avif?width=512",
      "https://images.meesho.com/images/products/394878737/lemrt_512.avif?width=512"
    ],
    category: "Men's Wear",
    subCategory: "Shorts",
    fabric: "Cotton",
    slug: "cotton-shorts"
  },
  {
    name: "Beaded Necklace",
    priceWithDiscount: 399,
    priceWithoutDiscount: 499,
    discountPercent: 20,
    description: "Handcrafted beaded necklace with adjustable clasp closure.",
    colors: [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 0, stock: 15 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/94465597/obnct_512.avif?width=512",
      "https://images.meesho.com/images/products/94465597/obnct_512.avif?width=512",
      "https://images.meesho.com/images/products/94465597/obnct_512.avif?width=512",
      "https://images.meesho.com/images/products/94465597/obnct_512.avif?width=512"
    ],
    category: "Women's Accessories",
    subCategory: "Jewelry",
    fabric: "Beads",
    slug: "beaded-necklace"
  },
  {
    name: "Cotton Kurta",
    priceWithDiscount: 999,
    priceWithoutDiscount: 1299,
    discountPercent: 23,
    description: "Straight-fit cotton kurta with side slits and button placket.",
    colors:  [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 20, stock: 4 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/467919268/7iyie_512.avif?width=512",
      "https://images.meesho.com/images/products/467919268/7q6o9_512.avif?width=512",
      "https://images.meesho.com/images/products/467919268/ubxa8_512.avif?width=512",
      "https://images.meesho.com/images/products/467919268/2bcbe_512.avif?width=512"
    ],
    category: "Men's Wear",
    subCategory: "Ethnic",
    fabric: "Cotton",
    slug: "cotton-kurta"
  },
  {
    name: "Faux Leather Belt",
    priceWithDiscount: 49,
    priceWithoutDiscount: 69,
    discountPercent: 29,
    description: "Adjustable faux leather belt with metallic buckle.",
    colors: [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 0, stock: 20 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/451362118/4aflp_512.avif?width=512",
      "https://images.meesho.com/images/products/451362118/5ndb4_512.avif?width=512",
      "https://images.meesho.com/images/products/451362118/bumvg_512.avif?width=512",
      "https://images.meesho.com/images/products/451362118/rbqso_512.avif?width=512"
    ],
    category: "Accessories",
    subCategory: "Belts",
    fabric: "Faux Leather",
    slug: "faux-leather-belt"
  },
  {
    name: "Velvet Blazer",
    priceWithDiscount: 279,
    priceWithoutDiscount: 349,
    discountPercent: 20,
    description: "Tailored velvet blazer with notched lapels and two-button closure.",
    colors: [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 25, stock: 3 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/615456130/i6nom_512.avif?width=512",
      "https://images.meesho.com/images/products/615456130/qixrz_512.avif?width=512",
      "https://images.meesho.com/images/products/615456130/gdqha_512.avif?width=512",
      "https://images.meesho.com/images/products/615456130/rqena_512.avif?width=512"
    ],
    category: "Men's Wear",
    subCategory: "Formal Wear",
    fabric: "Velvet",
    slug: "velvet-blazer"
  },
  {
    name: "Striped Crop Top",
    priceWithDiscount: 79,
    priceWithoutDiscount: 99,
    discountPercent: 20,
    description: "Casual striped crop top with round neck and short sleeves.",
    colors:  [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 10 },
      { colorName: "green", colorCode: "#00ff15ff", stock: 10 },
      { colorName: "Blue", colorCode: "#0044cdff", stock: 10 }
    ],
    sizes: [{ size: "S", priceIncrease: 5, stock: 6 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/608697867/sesqc_512.avif?width=512",
      "https://images.meesho.com/images/products/608697867/sesqc_512.avif?width=512",
      "https://images.meesho.com/images/products/608697867/sesqc_512.avif?width=512",
      "https://images.meesho.com/images/products/608697867/sesqc_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Tops",
    fabric: "Cotton Jersey",
    slug: "striped-crop-top"
  },
  {
    name: "Sports Joggers",
    priceWithDiscount: 129,
    priceWithoutDiscount: 159,
    discountPercent: 19,
    description: "Slim-fit joggers with elastic waist and ankle cuffs.",
    colors: [{ colorName: "Charcoal", colorCode: "#36454F", stock: 12 }],
    sizes: [{ size: "L", priceIncrease: 10, stock: 5 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/608374679/n1edb_512.avif?width=512",
      "https://images.meesho.com/images/products/608374679/aop39_512.avif?width=512",
      "https://images.meesho.com/images/products/608374679/fdsin_512.avif?width=512"
    ],
    category: "Men's Wear",
    subCategory: "Activewear",
    fabric: "Polyester Blend",
    slug: "sports-joggers"
  },
  {
    name: "High Waist Jeans",
    priceWithDiscount: 159,
    priceWithoutDiscount: 189,
    discountPercent: 16,
    description: "High-rise skinny jeans with stretch fabric and zip fly.",
    colors: [{ colorName: "Light Blue", colorCode: "#87CEEB", stock: 10 }],
    sizes: [{ size: "M", priceIncrease: 10, stock: 5 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/611951301/daxqx_512.avif?width=512",
      "https://images.meesho.com/images/products/611951301/wkdes_512.avif?width=512",
      "https://images.meesho.com/images/products/611951301/j5prp_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Jeans",
    fabric: "Denim Stretch",
    slug: "high-waist-jeans"
  },
  {
    name: "Canvas Backpack",
    priceWithDiscount: 199,
    priceWithoutDiscount: 249,
    discountPercent: 20,
    description: "Durable canvas backpack with multiple compartments and adjustable straps.",
    colors: [{ colorName: "Khaki", colorCode: "#C3B091", stock: 11 }],
    sizes: [{ size: "Standard", priceIncrease: 0, stock: 11 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/326565431/nfyak_512.avif?width=512",
      "https://images.meesho.com/images/products/326565431/3gp91_512.avif?width=512",
      "https://images.meesho.com/images/products/326565431/q3cni_512.avif?width=512",
      "https://images.meesho.com/images/products/326565431/mi1qk_512.avif?width=512"
    ],
    category: "Accessories",
    subCategory: "Bags",
    fabric: "Canvas",
    slug: "canvas-backpack"
  },
  {
    name: "Embroidered Jutti",
    priceWithDiscount: 899,
    priceWithoutDiscount: 1099,
    discountPercent: 18,
    description: "Traditional Punjabi jutti with intricate embroidery and padded insole.",
    colors: [{ colorName: "Gold", colorCode: "#FFD700", stock: 6 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    sizes: [{ size: "6", priceIncrease: 0, stock: 3 }],
    img: ["https://images.meesho.com/images/products/541620834/jspct_512.avif?width=512",
      "https://images.meesho.com/images/products/541620834/1pngv_512.avif?width=512",
      "https://images.meesho.com/images/products/541620834/knjan_512.avif?width=512"
    ],
    category: "Women's Footwear",
    subCategory: "Ethnic Footwear",
    fabric: "Leather & Thread",
    slug: "embroidered-jutti"
  },
  {
    name: "Wool Scarf",
    priceWithDiscount: 69,
    priceWithoutDiscount: 89,
    discountPercent: 22,
    description: "Soft wool scarf with fringed edges and plaid design.",
    colors: [{ colorName: "Red Check", colorCode: "#B22222", stock: 10 }],
    sizes: [{ size: "Free Size", priceIncrease: 0, stock: 10 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/458795472/b0eyt_512.avif?width=512",
      "https://images.meesho.com/images/products/458795472/zpwna_512.avif?width=512",
      "https://images.meesho.com/images/products/458795472/o3tlh_512.avif?width=512",
      "https://images.meesho.com/images/products/458795472/va8uj_512.avif?width=512"
    ],
    category: "Accessories",
    subCategory: "Winter Wear",
    fabric: "Wool",
    slug: "wool-scarf"
  },
  {
    name: "Satin Nightwear Set",
    priceWithDiscount: 1299,
    priceWithoutDiscount: 1599,
    discountPercent: 19,
    description: "Two-piece satin nightwear set with lace detailing and elastic waistband.",
    colors: [{ colorName: "Rose Pink", colorCode: "#FFC0CB", stock: 9 }],
    sizes: [{ size: "M", priceIncrease: 10, stock: 4 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/482311039/ichoh_512.avif?width=512",
      "https://images.meesho.com/images/products/482311039/5mitr_512.avif?width=512",
      "https://images.meesho.com/images/products/482311039/ljbas_512.avif?width=512",
      "https://images.meesho.com/images/products/482311039/6h9t1_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Loungewear",
    fabric: "Satin",
    slug: "satin-nightwear-set"
  },
  {
    name: "Corduroy Overshirt",
    priceWithDiscount: 179,
    priceWithoutDiscount: 219,
    discountPercent: 18,
    description: "Textured corduroy overshirt with front pockets and button cuffs.",
    colors: [{ colorName: "Forest Green", colorCode: "#228B22", stock: 8 }],
    sizes: [{ size: "L", priceIncrease: 10, stock: 5 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/590033786/rcym0_512.avif?width=512",
      "https://images.meesho.com/images/products/590033786/u2agw_512.avif?width=512",
      "https://images.meesho.com/images/products/590033786/jxnnn_512.avif?width=512",
      "https://images.meesho.com/images/products/590033786/nqtmo_512.avif?width=512"
    ],
    category: "Men's Wear",
    subCategory: "Casual Shirts",
    fabric: "Corduroy",
    slug: "corduroy-overshirt"
  },
  {
    name: "Printed Kaftan",
    priceWithDiscount: 899,
    priceWithoutDiscount: 1099,
    discountPercent: 18,
    description: "Comfortable printed kaftan with drawstring waist and wide sleeves.",
    colors: [{ colorName: "Aqua Blue", colorCode: "#00FFFF", stock: 6 }],
    sizes: [{ size: "Free Size", priceIncrease: 0, stock: 6 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/325235609/xjxux_512.avif?width=512",
      "https://images.meesho.com/images/products/325235609/zzaxp_512.avif?width=512",
      "https://images.meesho.com/images/products/325235609/ggkor_512.avif?width=512",
      "https://images.meesho.com/images/products/325235609/tcb1w_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Loungewear",
    fabric: "Rayon",
    slug: "printed-kaftan"
  },
  {
    name: "Graphic Sweatshirt",
    priceWithDiscount: 139,
    priceWithoutDiscount: 169,
    discountPercent: 18,
    description: "Crew-neck sweatshirt with bold front graphic and ribbed cuffs.",
    colors: [{ colorName: "Grey Marl", colorCode: "#B2BEB5", stock: 12 }],
    sizes: [{ size: "XL", priceIncrease: 10, stock: 7 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/617323754/pzxcb_512.avif?width=512",
      "https://images.meesho.com/images/products/617323754/pzxcb_512.avif?width=512",
      "https://images.meesho.com/images/products/617323754/pzxcb_512.avif?width=512",
      "https://images.meesho.com/images/products/617323754/pzxcb_512.avif?width=512"
    ],
    category: "Men's Wear",
    subCategory: "Sweatshirts",
    fabric: "Cotton Fleece",
    slug: "graphic-sweatshirt"
  },
  {
    name: "Boho Maxi Skirt",
    priceWithDiscount: 999,
    priceWithoutDiscount: 1299,
    discountPercent: 23,
    description: "Tiered boho-style maxi skirt with paisley print and elastic waist.",
    colors: [{ colorName: "Rust Orange", colorCode: "#B7410E", stock: 9 }],
    sizes: [{ size: "M", priceIncrease: 10, stock: 5 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/541913943/jsdwt_512.avif?width=512",
      "https://images.meesho.com/images/products/541913943/shnoa_512.avif?width=512",
      "https://images.meesho.com/images/products/541913943/khszg_512.avif?width=512",
      "https://images.meesho.com/images/products/541913943/e9ii3_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Skirts",
    fabric: "Viscose",
    slug: "boho-maxi-skirt"
  },
  {
    name: "Slim Fit Blazer",
    priceWithDiscount: 299,
    priceWithoutDiscount: 369,
    discountPercent: 19,
    description: "Formal slim-fit blazer with notched lapels and two-button closure.",
    colors: [{ colorName: "Navy", colorCode: "#000080", stock: 6 }],
    sizes: [{ size: "L", priceIncrease: 15, stock: 3 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/619395775/ajpsb_512.avif?width=512",
      "https://images.meesho.com/images/products/619395775/ggniw_512.avif?width=512",
      "https://images.meesho.com/images/products/619395775/jivez_512.avif?width=512",
      "https://images.meesho.com/images/products/619395775/vqsek_512.avif?width=512"
    ],
    category: "Men's Wear",
    subCategory: "Formal Wear",
    fabric: "Polyviscose",
    slug: "slim-fit-blazer"
  },
  {
    name: "Handloom Saree",
    priceWithDiscount: 1899,
    priceWithoutDiscount: 2299,
    discountPercent: 17,
    description: "Authentic handloom cotton saree with traditional border design.",
    colors: [{ colorName: "Indigo", colorCode: "#3F00FF", stock: 5 }],
    sizes: [{ size: "Free Size", priceIncrease: 0, stock: 5 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/394132107/jrtee_512.avif?width=512",
      "https://images.meesho.com/images/products/394132107/4rozw_512.avif?width=512",
      "https://images.meesho.com/images/products/394132107/nts0y_512.avif?width=512",
      "https://images.meesho.com/images/products/394132107/yne1f_512.avif?width=512"


    ],
    category: "Women's Wear",
    subCategory: "Ethnic",
    fabric: "Handloom Cotton",
    slug: "handloom-saree"
  },
  {
    name: "Formal Leather Shoes",
    priceWithDiscount: 299,
    priceWithoutDiscount: 349,
    discountPercent: 14,
    description: "Polished lace-up leather shoes suitable for business wear.",
    colors: [{ colorName: "Black", colorCode: "#000000", stock: 10 }],
    sizes: [{ size: "9", priceIncrease: 0, stock: 6 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/581313817/uxxhd_512.avif?width=512",
      "https://images.meesho.com/images/products/581313817/uauui_512.avif?width=512",
      "https://images.meesho.com/images/products/581313817/ffkie_512.avif?width=512",
      "https://images.meesho.com/images/products/581313817/kbfzy_512.avif?width=512"
    ],
    category: "Men's Footwear",
    subCategory: "Formal Shoes",
    fabric: "Leather",
    slug: "formal-leather-shoes"
  },
  {
    name: "Denim Dungaree",
    priceWithDiscount: 1399,
    priceWithoutDiscount: 1699,
    discountPercent: 18,
    description: "Casual denim dungaree with adjustable straps and front pocket.",
    colors: [{ colorName: "Light Blue", colorCode: "#87CEEB", stock: 8 }],
    sizes: [{ size: "S", priceIncrease: 10, stock: 5 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/579662200/tgcfg_512.avif?width=512",
      "https://images.meesho.com/images/products/579662200/x9joi_512.avif?width=512",
      "https://images.meesho.com/images/products/579662200/y8b16_512.avif?width=512",
      "https://images.meesho.com/images/products/579662200/epuxi_512.avif?width=512"
    ],
    category: "Women's Wear",
    subCategory: "Denim",
    fabric: "Denim",
    slug: "denim-dungaree"
  },
  {
    name: "Printed Shorts Set",
    priceWithDiscount: 499,
    priceWithoutDiscount: 699,
    discountPercent: 29,
    description: "Kids cotton shorts set with fun animal print and elastic waistband.",
    colors: [{ colorName: "Yellow", colorCode: "#FFFF00", stock: 14 }],
    sizes: [{ size: "Kids M", priceIncrease: 0, stock: 7 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/553086233/ev4tn_512.avif?width=512",
      "https://images.meesho.com/images/products/553086233/ha54n_512.avif?width=512",
      "https://images.meesho.com/images/products/553086233/n49rg_512.avif?width=512"
    ],
    category: "Kids Wear",
    subCategory: "Casual",
    fabric: "Cotton",
    slug: "printed-shorts-set"
  },


  {
    name: "Faux Fur Jacket",
    priceWithDiscount: 1599,
    priceWithoutDiscount: 1999,
    discountPercent: 20,
    description: "Warm faux fur jacket with zip closure and high neck.",
    colors: [{ colorName: "pink white", colorCode: "#FFFDD0", stock: 7 }],
    sizes: [{ size: "M", priceIncrease: 20, stock: 3 },
      { size: "M", priceIncrease: 20, stock: 3 },
      { size: "M", priceIncrease: 20, stock: 3 }
    ],
    img: ["https://images.meesho.com/images/products/617331257/bvjk8_512.avif?width=512", "https://images.meesho.com/images/products/617331257/wmcz8_512.avif?width=512", "https://images.meesho.com/images/products/617331257/m8vdo_512.avif?width=512"],
    category: "Women's Wear",
    subCategory: "Winter Wear",
    fabric: "Faux Fur",
    slug: "faux-fur-jacket"
  },
  {
    name: "Silk Necktie",
    priceWithDiscount: 89,
    priceWithoutDiscount: 119,
    discountPercent: 25,
    description: "Classic silk necktie with subtle textured pattern.",
    colors: [{ colorName: "brown", colorCode: "#800020", stock: 15 }],
    sizes: [{ size: "Standard", priceIncrease: 0, stock: 15 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/585833400/ckvtt_512.avif?width=512", "https://images.meesho.com/images/products/585833400/rw6fs_512.avif?width=512", "https://images.meesho.com/images/products/585833400/zatnt_512.avif?width=512"],
    category: "Accessories",
    subCategory: "Ties",
    fabric: "Silk",
    slug: "silk-necktie"
  },
  {
    name: "Athletic Tank Top",
    priceWithDiscount: 69,
    priceWithoutDiscount: 89,
    discountPercent: 22,
    description: "Sleeveless moisture-wicking tank top ideal for workouts.",
    colors: [{ colorName: "white", colorCode: "#000000", stock: 12 }],
    sizes: [{ size: "L", priceIncrease: 5, stock: 6 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/566199249/ongok_512.avif?width=512", "https://images.meesho.com/images/products/566199249/kxof0_512.avif?width=512", "https://images.meesho.com/images/products/566199249/lbs9s_512.avif?width=512"],
    category: "Men's Wear",
    subCategory: "Activewear",
    fabric: "Polyester",
    slug: "athletic-tank-top"
  },
  {
    name: "Printed Scarf",
    priceWithDiscount: 59,
    priceWithoutDiscount: 79,
    discountPercent: 25,
    description: "Lightweight printed scarf with soft tassels at the edges.",
    colors: [{ colorName: "Teal Pattern", colorCode: "#008080", stock: 10 }],
    sizes: [{ size: "Free Size", priceIncrease: 0, stock: 10 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/455571617/ueuxm_512.avif?width=512", "https://images.meesho.com/images/products/455571617/6yhjj_512.avif?width=512", "https://images.meesho.com/images/products/455571617/xdabh_512.avif?width=512"],
    category: "Accessories",
    subCategory: "Scarves",
    fabric: "Viscose",
    slug: "printed-scarf"
  },
  {
    name: "Chino Pants",
    priceWithDiscount: 139,
    priceWithoutDiscount: 169,
    discountPercent: 18,
    description: "Slim-fit chino pants with belt loops and side pockets.",
    colors: [{ colorName: "Khaki", colorCode: "#C3B091", stock: 14 }],
    sizes: [{ size: "32", priceIncrease: 0, stock: 8 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://images.meesho.com/images/products/472277209/7rbb7_512.avif?width=512", "https://images.meesho.com/images/products/472277209/44k66_512.avif?width=512", "https://images.meesho.com/images/products/472277209/podoc_512.avif?width=512"],
    category: "Men's Wear",
    subCategory: "Pants",
    fabric: "Cotton Twill",
    slug: "chino-pants"
  },
  {
    name: "Chino Pants",
    priceWithDiscount: 139,
    priceWithoutDiscount: 169,
    discountPercent: 18,
    description: "Slim-fit chino pants with belt loops and side pockets.",
    colors: [{ colorName: "Khaki", colorCode: "#C3B091", stock: 14 }],
    sizes: [{ size: "32", priceIncrease: 0, stock: 8 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSewZRon4a4cihmrfvj-b2slQfGybOFwQ2hJsxFsGeBPQCQN-OHDkLv4ywPDkO7cAqejFPiwPnF38YIyVs5g9JDd9daRjvvZRvg2qbbbP9Uq-WJofw77dWcuQ",
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR0LFp0ONkxPMaAHcoS3eqKLr28JSIXqSfqLzu9BXHt_CsRd9HyZ6lyNIqvMew-cnaKnDF-avoPMxY4MRspOcL8qbJy_94KyRiJM4aSbP8",
      "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ1XtD0hs-kvhZdVtgqP_JLw8Mv6JKYw8apbiIsmgtvirTVnH2_oBnBwa2z09u2Zku_H9yk4H59zvEVhK4qXGBXnnBB2qBtE0aCGLg0T3p8"],
    category: "Men's Wear",
    subCategory: "Pants",
    fabric: "Cotton Twill",
    slug: "chino-pants"
  },
  {
    name: "Embellished Clutch",
    priceWithDiscount: 699,
    priceWithoutDiscount: 899,
    discountPercent: 22,
    description: "Small embellished clutch bag with detachable chain strap.",
    colors: [{ colorName: "Silver", colorCode: "#C0C0C0", stock: 5 }],
    sizes: [{ size: "Standard", priceIncrease: 0, stock: 5 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSnqNIIjUNkK__HIBc3tA_J7JprPKsy6X0GRZmcacR5PEwNBq9L7V8S7z4CgIhJ8hH0zEclJv04CRju1u1yO4wKYDzOUAgdPoIArVcow6xDc4XNWJli1a8Gig", "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSPjYEdqszJkeLsmpw92xeju2My-8DfQicqaUmzLTmx1DkYt-hmyWNkttf6PDK7vCQaIXwM5kr8OCecdzuSHNrHyfVJx17lNBUuOURVesmcINy8VYw4BEFCUA", "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRFW35WnvXUo8sZn0WGrUod1gJxy7h0mAphCsvtmMRSYe6bPlwEJQvsstIsrXcDyOuL6kPVRBuveX0cDkjzgRogyoZmoNukVDLhkq60gHNhgBV6JVeEp7rb"],
    category: "Women's Accessories",
    subCategory: "Bags",
    fabric: "Synthetic",
    slug: "embellished-clutch"
  },
  {
    name: "Kids Denim Jacket",
    priceWithDiscount: 999,
    priceWithoutDiscount: 1199,
    discountPercent: 17,
    description: "Cute kids denim jacket with patch detailing.",
    colors: [{ colorName: "Blue", colorCode: "#0000FF", stock: 8 }],
    sizes: [{ size: "Kids L", priceIncrease: 0, stock: 4 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQvAi75NHLOWu0ejFxG-wPj3XKeFa5y4ZQd5mviUKX3osdz9rIo_QPgbmYbcGD2nvVrDvy1ybevV7wMAJeG6BAke3xfeqMvYMYTQ8v7K_7X-3tKRdYkK-IMAe4", "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQlk2qXRsUK2KwrDrfLsb_tk0PAJFBN30xcYBbjciApKq2IgVSeXi7vpe7uCbdR9X-gnlf1di-oKxx4gv4Ix8FrvG5mYx1JTWXFvOUpVTiOuQ4qnjQFNQ4yAQ", "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcStkCCXXltgOLmxAFCLLtxvPuTK084CMgZs7SBPbs1V9gmKejwaBXSNp8c6OfLwSUU5xxeU_nZg28cDm4kNjVkOIzas5o-FNZo6xgtTjTL8"],
    category: "Kids Wear",
    subCategory: "Outerwear",
    fabric: "Denim",
    slug: "kids-denim-jacket"
  },
  {
    name: "Pleated Palazzo Pants",
    priceWithDiscount: 899,
    priceWithoutDiscount: 1099,
    discountPercent: 18,
    description: "Wide-leg pleated palazzo pants with elastic back waistband.",
    colors: [{ colorName: "Beige", colorCode: "#F5F5DC", stock: 9 }],
    sizes: [{ size: "M", priceIncrease: 10, stock: 5 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSXtGhXZDxCRnOFuVg9qS04ExLIKPas3jTyUhtfu1fwJ7JZUDL0yLzUMpOeaofWLj3vTnwXKDtr-l_GgX8FzGFNVqGrNIuYcMw7hDCN2gIp", "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQOt7cSoAxSvOhWz60beJdRTuw-6SaADwKMHPV2A3lm2pIjcWdBD6OsxX65tEpi8jIsdqlJlReqfUQh0oahhlmZoE1F1-tayfw8V_6BWRs", "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQ-S53RW16aGWXt1hdwQtH2vCNuJW1e-yPeHYNzHaL1YYKeZ_Ur3K7zZ8zKAPZoWfbiv0qPPHDGRYRl_rptqpO9iBynHdS6KAkRoQjG8n37"],
    category: "Women's Wear",
    subCategory: "Trousers",
    fabric: "Poly Crepe",
    slug: "pleated-palazzo-pants"
  },
  {
    name: "Puffer Vest",
    priceWithDiscount: 149,
    priceWithoutDiscount: 179,
    discountPercent: 17,
    description: "Lightweight sleeveless puffer vest with zip closure.",
    colors: [{ colorName: "Navy", colorCode: "#000080", stock: 10 }],
    sizes: [{ size: "M", priceIncrease: 10, stock: 6 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTtVfXajvVCTQ1UPaEIYqIC1VXmX0ufYgxh-BgGZ2JO1_2xW9lh4JsYmLbPahw342J8piJ61DLvpg2tKIPeK4WSbJYINgvW3Af9zCuxqafQwGMl-BbvNQw_Yw", "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQv_O1JG051WE_ESVIBUMAud1yOkAZdbxYTOxo72nruI5fwieK4IRLYNixrfHvCk2mBZwEB4tM7j0jNnUHyf_w0ZqQw7OvAYO4Jmt9iukv4W6F1PhZNwn443g", "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTns7lJTceHiQN0OkV0Hj7KB63Q4Df9flqlWcl3lTd-YBHT__MQTmrRNV63NWd1rxKLxz2GErAwNK4WGZgLj-vDjEKtDI91_BEZttYGeDz7-912O068Z5ZBGQ"],
    category: "Men's Wear",
    subCategory: "Outerwear",
    fabric: "Polyester",
    slug: "puffer-vest"
  },
  {
    name: "Suede Loafers",
    priceWithDiscount: 219,
    priceWithoutDiscount: 259,
    discountPercent: 15,
    description: "Soft suede loafers with cushioned sole and slip-on design.",
    colors: [{ colorName: "Tan", colorCode: "#D2B48C", stock: 7 }],
    sizes: [{ size: "9", priceIncrease: 0, stock: 3 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTg-Lsp8WXSd-Cz-tkdaxVGcIeslr_QgaKszCgIJ3SArRynSRUgU2Nz81E-jahZxaIB_atlINbTBem8cpmsQj9UPtsFTTGqH8MJRjve61z1kja6QjuND1ai", "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRzDcpzQcVMv3IG78O8vXNbHN8j1yFQmy_D8xv-h7HkfWavej-am5HCiYt3hNDcQlbQFDDhsCZu9_dh7-jrNrVKJY8j2saD2DfnUDN8_73Gzqoc90_wkfv0kbTF", "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRsyJryNFX4DzvSrHMCKTpUXAMBYWCiGLeKBpdvdmBuYhFTU63oD-AxmH5ox44WKBUSNOjyiyB8-hH37ttqxs_dCYfaTpsk5k42g1nh8p2 cjeN4KnpOyV1umQ"],
    category: "Men's Footwear",
    subCategory: "Casual Shoes",
    fabric: "Suede Leather",
    slug: "suede-loafers"
  },
  {
    name: "Wool Beanie",
    priceWithDiscount: 49,
    priceWithoutDiscount: 69,
    discountPercent: 29,
    description: "Knitted wool beanie for warmth and style during winters.",
    colors: [{ colorName: "Charcoal", colorCode: "#36454F", stock: 15 }],
    sizes: [{ size: "Free Size", priceIncrease: 0, stock: 15 }
       ,{ size: "M", priceIncrease: 20, stock: 4 },
      { size: "L", priceIncrease: 20, stock: 4 }
    ],
    img: ["https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR9GXtqSnXNgtsf7r-E8k3vp9tDdPTX1wHes6bE4x6IA_a6mn6okyCqcBg9AHq38_OtwGfwefZVBxuUswOxyTu04gDfz4ZbHB7VqSbuUwp98SLo1XvxkEgPwA", "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRS85cNweTHeL-nGkIbpG2Hk_NsFlcKeDTbxhJTbT1WOLOPJT2frTL9pN2IkJ2uns0cft6D8QlAepXB7MQMGHGMqZQXxVeWrffAHd3Bv6INFsyTB8ZkqO2-fA", "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTcN8GaMeEYi_771HGArh-DCDB7d0kWoS2f_FGJZ8gAfnnWtp2zifInipNUyQiJrBt7_YjpTNXcUZM7xG9z4Yrf79bUGmHg5oweswQQpWPg"],
    category: "Accessories",
    subCategory: "Winter Wear",
    fabric: "Wool",
    slug: "wool-beanie"
  },

];


// toastmessage

let conainermain = document.getElementById('containermain')
let showstatus = document.getElementById('status')
let messag = document.getElementById('messag')
let root = document.documentElement


function showtoast(result, mesag) {
  if (result == "success") {
    showstatus.textcontent = "success"
    messag.textContent = mesag
    root.style.setProperty('--bg-green-theme-color',"rgb(34, 0, 255)")
  }
  else {
    showstatus.textContent = "error"
    messag.textContent = mesag
    root.style.setProperty('--bg-green-theme-color',"rgba(255, 0, 0, 1)")
  }
  conainermain.classList.add('active')
  setTimeout(() => {
    conainermain.classList.remove('active')

  }, 5000)
}




