// Every piece on the site. This is the only file to change when a piece is sold, repriced or added.
//   price:  in CHF.  was: an earlier, higher price, or null.  sold: true or false.
//   photos: file names without ".webp"; each needs a large file in photos/ and a small one in photos/small/.
//   tall:   height of the cut-out picture in centimetres, so that all pots share one scale on the shelves.
//           "estimated": true means the size was judged from photographs; it is never shown as a measurement.
//   glaze:  background colour of the piece's own page, taken from its glaze: deep for a pot photographed on black, light for one photographed on white.
const WORKS = [
{
  "slug": "cobalt-black-whale-cup-1",
  "tall": 7.9,
  "glaze": "#20344b",
  "name": "Cobalt Black Whale Cup",
  "price": 45.0,
  "was": null,
  "sold": true,
  "categories": [
    "drinking-wares",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware form in Cobalt-Black Glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 12.5cm x 6.5cm x 8cm",
    "2025",
    "Food safe, dishwasher safe, microwave safe, and water-tight vessel."
  ],
  "photos": [
    "cobalt-black-whale-cup-1-1",
    "cobalt-black-whale-cup-1-2",
    "cobalt-black-whale-cup-1-3",
    "cobalt-black-whale-cup-1-4",
    "cobalt-black-whale-cup-1-5",
    "cobalt-black-whale-cup-1-6",
    "cobalt-black-whale-cup-1-7"
  ]
},
{
  "slug": "stoneware-and-wood-ash-bucket",
  "tall": 22.9,
  "glaze": "#c9ba95",
  "name": "Stoneware and Wood-ash Bucket",
  "price": 100.0,
  "was": null,
  "sold": true,
  "categories": [
    "buckets",
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware Vessel in Wood-ash glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 24.5cm x 19cm",
    "2025",
    "This bucket is dishwasher safe and food safe."
  ],
  "photos": [
    "stoneware-and-wood-ash-bucket-1",
    "stoneware-and-wood-ash-bucket-2"
  ]
},
{
  "slug": "organic-form-2",
  "tall": 18.7,
  "estimated": true,
  "glaze": "#ccb994",
  "name": "Organic Form",
  "price": 160.0,
  "was": null,
  "sold": true,
  "categories": [
    "gas-fired-pieces",
    "sculptural"
  ],
  "details": [
    "Up-cycled stoneware and porcelain form in wood-ash glaze",
    "Firing: Cone 10 gas reduction",
    "2025"
  ],
  "photos": [
    "organic-form-2-1",
    "organic-form-2-2",
    "organic-form-2-3",
    "organic-form-2-4",
    "organic-form-2-5"
  ]
},
{
  "slug": "organic-form",
  "tall": 26.8,
  "estimated": true,
  "glaze": "#d1b890",
  "name": "Organic Form",
  "price": 160.0,
  "was": null,
  "sold": true,
  "categories": [
    "gas-fired-pieces",
    "sculptural"
  ],
  "details": [
    "Up-cycled stoneware and porcelain form in wood-ash glaze",
    "Firing: Cone 10 gas reduction",
    "2025"
  ],
  "photos": [
    "organic-form-1",
    "organic-form-2",
    "organic-form-3",
    "organic-form-4",
    "organic-form-2-4",
    "organic-form-2-5"
  ]
},
{
  "slug": "wood-ash-organic-vessel-2",
  "tall": 17.3,
  "estimated": true,
  "glaze": "#bbbdac",
  "name": "Wood-ash Organic Vessel",
  "price": 480.0,
  "was": null,
  "sold": false,
  "categories": [
    "sculptural",
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Porcelain vessel in Wood-ash glaze",
    "Firing: cone 10 gas reduction",
    "2025",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "wood-ash-organic-vessel-2-1",
    "wood-ash-organic-vessel-2-2",
    "wood-ash-organic-vessel-2-3"
  ]
},
{
  "slug": "wood-ash-organic-vessel-1",
  "tall": 16.6,
  "estimated": true,
  "glaze": "#c2bbab",
  "name": "Wood-ash Organic Vessel",
  "price": 480.0,
  "was": null,
  "sold": false,
  "categories": [
    "sculptural",
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Porcelain vessel in Wood-ash glaze",
    "Firing: cone 10 gas reduction",
    "2025",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "wood-ash-organic-vessel-1-1",
    "wood-ash-organic-vessel-1-2",
    "wood-ash-organic-vessel-2-3"
  ]
},
{
  "slug": "wood-ash-organic-vessel",
  "tall": 17.8,
  "estimated": true,
  "glaze": "#bbbdac",
  "name": "Wood-ash Organic Vessel",
  "price": 480.0,
  "was": null,
  "sold": false,
  "categories": [
    "sculptural",
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Porcelain vessel in Wood-ash glaze",
    "Firing: cone 10 gas reduction",
    "2025",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "wood-ash-organic-vessel-1",
    "wood-ash-organic-vessel-2",
    "wood-ash-organic-vessel-2-3"
  ]
},
{
  "slug": "dancing-bottle-1",
  "tall": 25.6,
  "estimated": true,
  "glaze": "#a7c0c5",
  "name": "Dancing Bottle",
  "price": 480.0,
  "was": null,
  "sold": false,
  "categories": [
    "jars",
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Dancing Bottle is a stoneware jar that is unglazed on the outside, lined with an SG20 and wood-ash glaze inside.",
    "Firing: Cone 10 Gas reduction",
    "2025"
  ],
  "photos": [
    "dancing-bottle-1-1",
    "dancing-bottle-1-2",
    "dancing-bottle-1-3",
    "dancing-bottle-1-4",
    "dancing-bottle-1-5"
  ]
},
{
  "slug": "dancing-bottle",
  "tall": 28.3,
  "estimated": true,
  "glaze": "#d0b89a",
  "name": "Dancing Bottle",
  "price": 480.0,
  "was": null,
  "sold": false,
  "categories": [
    "jars",
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Dancing Bottle is a stoneware jar that is unglazed on the outside, lined with an SG20 and wood-ash glaze inside.",
    "Firing: Cone 10 Gas reduction",
    "2025"
  ],
  "photos": [
    "dancing-bottle-1",
    "dancing-bottle-2",
    "dancing-bottle-3",
    "dancing-bottle-1-5"
  ]
},
{
  "slug": "dancing-jar",
  "tall": 29.9,
  "estimated": true,
  "glaze": "#c1bbab",
  "name": "Dancing Jar",
  "price": 420.0,
  "was": null,
  "sold": true,
  "categories": [
    "large-vessels",
    "jars",
    "gas-fired-pieces"
  ],
  "details": [
    "Dancing Jar is a stoneware jar that is unglazed on the outside, and lined with an SG20 and wood-ash glaze on the inside.",
    "Firing: Cone 10 Gas reduction",
    "2025"
  ],
  "photos": [
    "dancing-jar-1",
    "dancing-jar-2",
    "dancing-jar-3",
    "dancing-jar-4",
    "dancing-bottle-1-5"
  ]
},
{
  "slug": "shino-whale-cup-3",
  "tall": 7.8,
  "glaze": "#cbb8a9",
  "name": "Shino Whale Cup",
  "price": 25.0,
  "was": null,
  "sold": true,
  "categories": [
    "drinking-wares",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware form in Shino Glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 12cm x 7cm x 8cm",
    "2025",
    "This cup is a food safe, dishwasher safe, microwave safe, and water-tight vessel."
  ],
  "photos": [
    "shino-whale-cup-3-1",
    "shino-whale-cup-3-2",
    "shino-whale-cup-3-3",
    "shino-whale-cup-3-4"
  ]
},
{
  "slug": "shino-whale-cup-2",
  "tall": 8.0,
  "glaze": "#cbb8a8",
  "name": "Shino Whale Cup",
  "price": 25.0,
  "was": null,
  "sold": true,
  "categories": [
    "drinking-wares",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware form in Shino Glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 12cm x 7cm x 8cm",
    "2025",
    "This cup is a food safe, dishwasher safe, microwave safe, and water-tight vessel."
  ],
  "photos": [
    "shino-whale-cup-2-1",
    "shino-whale-cup-2-2",
    "shino-whale-cup-2-3",
    "shino-whale-cup-3-4"
  ]
},
{
  "slug": "wood-ash-whale-cup",
  "tall": 8.0,
  "glaze": "#cfb896",
  "name": "Wood-ash Whale Cup",
  "price": 45.0,
  "was": null,
  "sold": true,
  "categories": [
    "drinking-wares",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware form in Wood-ash Glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 12cm x 7cm x 8cm",
    "2025",
    "This cup is a food safe, dishwasher safe, microwave safe, and water-tight vessel."
  ],
  "photos": [
    "wood-ash-whale-cup-1",
    "wood-ash-whale-cup-2",
    "wood-ash-whale-cup-3",
    "shino-whale-cup-3-4"
  ]
},
{
  "slug": "large-vessel",
  "tall": 33.1,
  "estimated": true,
  "glaze": "#bfbcab",
  "name": "Large Vessel",
  "price": 950.0,
  "was": null,
  "sold": false,
  "categories": [
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Vessel in SG20 glaze",
    "Firing: Cone 10 Gas Reduction",
    "2025"
  ],
  "photos": [
    "large-vessel-1",
    "large-vessel-2",
    "large-vessel-3",
    "large-vessel-4"
  ]
},
{
  "slug": "wood-fired-whale-cup-2",
  "tall": 9.3,
  "glaze": "#d0b6ab",
  "name": "Wood-fired Whale Cup",
  "price": 55.0,
  "was": null,
  "sold": true,
  "categories": [
    "drinking-wares",
    "anagama-wood-fired-pieces"
  ],
  "details": [
    "Stoneware form in wood-ash Glaze",
    "Firing: Cone 6 Anagama",
    "Dimensions: 12.5cm x 8cm x 7cm",
    "2025",
    "food safe, dishwasher safe, microwave safe, and water-tight vessel."
  ],
  "photos": [
    "wood-fired-whale-cup-2-1",
    "wood-fired-whale-cup-2-2",
    "wood-fired-whale-cup-2-3"
  ]
},
{
  "slug": "wood-fired-whale-cup",
  "tall": 10.2,
  "glaze": "#d8b4a3",
  "name": "Wood-fired Whale Cup",
  "price": 55.0,
  "was": null,
  "sold": true,
  "categories": [
    "drinking-wares",
    "anagama-wood-fired-pieces"
  ],
  "details": [
    "Stoneware form in wood-ash Glaze",
    "Firing: Cone 6 Anagama",
    "Dimensions: 12.5cm x 8cm x 7cm",
    "2025",
    "food safe, dishwasher safe, microwave safe, and water-tight vessel."
  ],
  "photos": [
    "wood-fired-whale-cup-1",
    "wood-fired-whale-cup-2-2",
    "wood-fired-whale-cup-2-3"
  ]
},
{
  "slug": "wood-fired-whale-cup-3",
  "tall": 9.6,
  "glaze": "#d0b6aa",
  "name": "Wood-fired Whale Cup",
  "price": 55.0,
  "was": null,
  "sold": true,
  "categories": [
    "drinking-wares",
    "anagama-wood-fired-pieces"
  ],
  "details": [
    "Stoneware form in wood-ash Glaze",
    "Firing: Cone 6 Anagama",
    "Dimensions: 12.5cm x 8cm x 7cm",
    "2025",
    "food safe, dishwasher safe, microwave safe, and water-tight vessel."
  ],
  "photos": [
    "wood-fired-whale-cup-3-1",
    "wood-fired-whale-cup-2-2",
    "wood-fired-whale-cup-2-3"
  ]
},
{
  "slug": "wood-fired-sake-set",
  "tall": 11.8,
  "estimated": true,
  "glaze": "#d2b88e",
  "name": "Wood-fired Sake Set",
  "price": 280.0,
  "was": null,
  "sold": false,
  "categories": [
    "drinking-wares",
    "anagama-wood-fired-pieces",
    "small-vessels"
  ],
  "details": [
    "Stoneware sake bottle and three sake cups in Natural Ash glaze",
    "Firing: Anagama wood-fire cone 10 reduction",
    "2025",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "wood-fired-sake-set-1",
    "wood-fired-sake-set-2",
    "wood-fired-sake-set-3"
  ]
},
{
  "slug": "cobalt-black-organic-vessel-3",
  "tall": 20.4,
  "glaze": "#b0badf",
  "name": "Cobalt Black Organic Vessel",
  "price": 750.0,
  "was": null,
  "sold": false,
  "categories": [
    "sculptural",
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware vessel in cobalt black glaze",
    "Firing: cone 10 gas reduction",
    "Dimensions: 16cm x 21cm",
    "2023",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "cobalt-black-organic-vessel-3-1",
    "cobalt-black-organic-vessel-3-2",
    "cobalt-black-organic-vessel-3-3",
    "cobalt-black-organic-vessel-3-4"
  ]
},
{
  "slug": "cobalt-black-organic-vessel-2",
  "tall": 21.9,
  "glaze": "#b0badf",
  "name": "Cobalt Black Organic Vessel",
  "price": 650.0,
  "was": null,
  "sold": false,
  "categories": [
    "sculptural",
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware vessel in cobalt black glaze",
    "Firing: cone 10 gas reduction",
    "Dimensions: 17.5 x 22.5cm",
    "2023",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "cobalt-black-organic-vessel-2-1",
    "cobalt-black-organic-vessel-2-2",
    "cobalt-black-organic-vessel-2-3",
    "cobalt-black-organic-vessel-2-4",
    "cobalt-black-organic-vessel-3-3",
    "cobalt-black-organic-vessel-3-4"
  ]
},
{
  "slug": "cobalt-black-organic-vessel-4",
  "tall": 21.6,
  "glaze": "#b0badf",
  "name": "Cobalt Black Organic Vessel",
  "price": 100.0,
  "was": null,
  "sold": true,
  "categories": [
    "jars",
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware jar in cobalt black glaze and red interior glaze",
    "Firing: cone 10 gas reduction",
    "Dimensions: 18cm x 21.5cm",
    "2024",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "cobalt-black-organic-vessel-4-1",
    "cobalt-black-organic-vessel-4-2",
    "cobalt-black-organic-vessel-4-3",
    "cobalt-black-organic-vessel-4-4",
    "cobalt-black-organic-vessel-3-4",
    "cobalt-black-organic-vessel-3-3"
  ]
},
{
  "slug": "cobalt-black-organic-vessel-1",
  "tall": 19.9,
  "glaze": "#b0badf",
  "name": "Cobalt Black Organic Vessel",
  "price": 650.0,
  "was": null,
  "sold": false,
  "categories": [
    "large-vessels",
    "sculptural",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware vessel in cobalt black glaze",
    "Firing: cone 10 gas reduction",
    "Dimensions: 16.5cm x 19.5cm",
    "2023",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "cobalt-black-organic-vessel-1-1",
    "cobalt-black-organic-vessel-1-2",
    "cobalt-black-organic-vessel-1-3",
    "cobalt-black-organic-vessel-3-4",
    "cobalt-black-organic-vessel-3-3"
  ]
},
{
  "slug": "cobalt-black-organic-vessel",
  "tall": 18.9,
  "glaze": "#b0badf",
  "name": "Cobalt Black Organic Vessel",
  "price": 650.0,
  "was": null,
  "sold": false,
  "categories": [
    "sculptural",
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware vessel in cobalt black glaze",
    "Firing: cone 10 gas reduction",
    "Dimensions: 16.5cm x 19.5cm",
    "2023",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "cobalt-black-organic-vessel-1",
    "cobalt-black-organic-vessel-2",
    "cobalt-black-organic-vessel-3"
  ]
},
{
  "slug": "geometric-vessel",
  "tall": 20.6,
  "estimated": true,
  "glaze": "#bebcab",
  "name": "Geometric Vessel",
  "price": 480.0,
  "was": null,
  "sold": false,
  "categories": [
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware vessel with unglazed exterior and wood-ash glaze interior",
    "Firing: cone 10 gas reduction",
    "2025"
  ],
  "photos": [
    "geometric-vessel-1",
    "geometric-vessel-2"
  ]
},
{
  "slug": "shino-vessel-with-organic-handle-accents",
  "tall": 17.2,
  "glaze": "#4b2b14",
  "name": "Shino Vessel with Organic Handle Accents",
  "price": 75.0,
  "was": null,
  "sold": true,
  "categories": [
    "small-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware vessel in shino glaze",
    "Firing: cone 10 gas reduction",
    "Dimensions: 15.5cm x 15cm",
    "2024",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "shino-vessel-with-organic-handle-accents-1",
    "shino-vessel-with-organic-handle-accents-2",
    "shino-vessel-with-organic-handle-accents-3"
  ]
},
{
  "slug": "sg20-tall-jar-with-expressive-strokes",
  "tall": 20.9,
  "glaze": "#432e1d",
  "name": "Tall SG20 Jar with Expressive Strokes",
  "price": 175.0,
  "was": null,
  "sold": true,
  "categories": [
    "large-vessels",
    "gas-fired-pieces",
    "jars"
  ],
  "details": [
    "Stoneware jar in SG20 glaze and red interior glaze",
    "Firing: cone 10 gas reduction",
    "Dimensions: 12cm x 21cm",
    "2020",
    "This piece is food-safe and water-tight"
  ],
  "photos": [
    "sg20-tall-jar-with-expressive-strokes-1",
    "sg20-tall-jar-with-expressive-strokes-2",
    "sg20-tall-jar-with-expressive-strokes-3"
  ]
},
{
  "slug": "wood-fired-vessel",
  "tall": 25.6,
  "glaze": "#3a3121",
  "name": "Wood-fired Jar",
  "price": 480.0,
  "was": null,
  "sold": true,
  "categories": [
    "jars",
    "anagama-wood-fired-pieces"
  ],
  "details": [
    "Porcelain jar in natural wood-ash glaze",
    "Firing: Anagama Wood-fire",
    "Dimensions: 15.5cm x 27cm",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "wood-fired-vessel-1",
    "wood-fired-vessel-2",
    "wood-fired-vessel-3",
    "wood-fired-vessel-4"
  ]
},
{
  "slug": "large-shino-bucket",
  "tall": 25.2,
  "glaze": "#492c13",
  "name": "Large Shino Bucket",
  "price": 125.0,
  "was": 205.0,
  "sold": true,
  "categories": [
    "large-vessels",
    "gas-fired-pieces",
    "buckets"
  ],
  "details": [
    "Stoneware bucket in shino glaze",
    "Firing: Cone 10 gas reduction",
    "Dimensions: 26cm x 21.5cm",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "large-shino-bucket-1",
    "large-shino-bucket-2",
    "large-shino-bucket-3",
    "large-shino-bucket-4"
  ]
},
{
  "slug": "bulbous-shino-vessel",
  "tall": 19.0,
  "glaze": "#4d2917",
  "name": "Bulbous Shino Vessel",
  "price": 175.0,
  "was": 205.0,
  "sold": true,
  "categories": [
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware vessel in shino and wood-ash glaze",
    "Firing: Cone 10 gas reduction",
    "Dimensions: 24.5cm x 17cm",
    "2024",
    "This vessel is non-toxic, but is not water-tight"
  ],
  "photos": [
    "bulbous-shino-vessel-1",
    "bulbous-shino-vessel-2",
    "bulbous-shino-vessel-3",
    "large-shino-bucket-4"
  ]
},
{
  "slug": "large-shino-jar",
  "tall": 31.1,
  "glaze": "#4d2917",
  "name": "Large Shino Jar",
  "price": 205.0,
  "was": null,
  "sold": true,
  "categories": [],
  "details": [
    "Stoneware jar in shino glaze",
    "Firing: Cone 10 gas reduction",
    "Dimensions: 21cm x 33cm",
    "2024",
    "This jar is non-toxic and food-safe"
  ],
  "photos": [
    "large-shino-jar-1",
    "large-shino-jar-2",
    "large-shino-jar-3",
    "large-shino-jar-4"
  ]
},
{
  "slug": "large-vessel-with-expressive-brush-stroke",
  "tall": 47.8,
  "glaze": "#3b3218",
  "name": "Large Vessel with Expressive Brush Stroke",
  "price": 1800.0,
  "was": null,
  "sold": false,
  "categories": [
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Vessel in SG20, wood-ash, and red glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 29cm x 45cm",
    "2025",
    "This vessel is water-tight and non-toxic"
  ],
  "photos": [
    "large-vessel-with-expressive-brush-stroke-1",
    "large-vessel-with-expressive-brush-stroke-2",
    "large-vessel-with-expressive-brush-stroke-3",
    "large-vessel-with-expressive-brush-stroke-4",
    "large-vessel-with-expressive-brush-stroke-5"
  ]
},
{
  "slug": "red-bird-pitcher-with-organic-accent",
  "tall": 15.3,
  "glaze": "#402f23",
  "name": "Red Bird Pitcher with Organic Accent",
  "price": 150.0,
  "was": null,
  "sold": true,
  "categories": [
    "drinking-wares",
    "pitchers",
    "gas-fired-pieces"
  ],
  "details": [
    "Porcelain form in Red Glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 21.5cm x 12.5cm x 16.5cm",
    "2025",
    "This pitcher is a food safe, dishwasher safe and water-tight vessel."
  ],
  "photos": [
    "red-bird-pitcher-with-organic-accent-1",
    "red-bird-pitcher-with-organic-accent-2",
    "red-bird-pitcher-with-organic-accent-3",
    "red-bird-pitcher-with-organic-accent-4",
    "red-bird-pitcher-with-organic-accent-5"
  ]
},
{
  "slug": "shino-jar",
  "tall": 16.5,
  "glaze": "#4b2b14",
  "name": "Shino Jar",
  "price": 175.0,
  "was": null,
  "sold": true,
  "categories": [
    "gas-fired-pieces",
    "jars"
  ],
  "details": [
    "Stoneware Jar in Shino glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 14.5cm x 21cm",
    "2025",
    "This jar is food safe, microwave safe, and dishwasher safe."
  ],
  "photos": [
    "shino-jar-1",
    "shino-jar-2",
    "shino-jar-3"
  ]
},
{
  "slug": "shino-and-woodash-bucket",
  "tall": 23.7,
  "glaze": "#4e2918",
  "name": "Shino and Wood-ash Bucket",
  "price": 200.0,
  "was": null,
  "sold": true,
  "categories": [
    "large-vessels",
    "gas-fired-pieces",
    "buckets"
  ],
  "details": [
    "Stoneware Vessel in Shino and Wood-ash glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 24.5cm x 19cm",
    "2025",
    "This bucket is dishwasher safe and food safe."
  ],
  "photos": [
    "shino-and-woodash-bucket-1",
    "shino-and-woodash-bucket-2",
    "shino-and-woodash-bucket-3",
    "shino-and-woodash-bucket-4",
    "shino-and-woodash-bucket-5",
    "shino-and-woodash-bucket-6"
  ]
},
{
  "slug": "large-shino-and-woodash-vessel-with-expressive-brushstroke",
  "tall": 25.0,
  "glaze": "#4b2a19",
  "name": "Large Shino and Wood-ash Vessel with Expressive Brushstroke",
  "price": 700.0,
  "was": null,
  "sold": false,
  "categories": [
    "large-vessels",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware Vessel in Shino and Wood-ash glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 24.5cm x 23cm",
    "2025",
    "This jar is non-toxic and water-tight"
  ],
  "photos": [
    "large-shino-and-woodash-vessel-with-expressive-brushstroke-1",
    "large-shino-and-woodash-vessel-with-expressive-brushstroke-2",
    "shino-and-woodash-bucket-4",
    "shino-and-woodash-bucket-5",
    "shino-and-woodash-bucket-6"
  ]
},
{
  "slug": "small-wood-fired-vessel-2",
  "tall": 8.7,
  "glaze": "#3d3029",
  "name": "Small Wood-fired Vessel",
  "price": 140.0,
  "was": null,
  "sold": true,
  "categories": [
    "anagama-wood-fired-pieces",
    "small-vessels"
  ],
  "details": [
    "Stoneware Vessel in Natural Ash glaze",
    "Firing: Anagama wood-fire cone 10 reduction",
    "Dimensions: 9.5cm x 8.5cm",
    "2025",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "small-wood-fired-vessel-2-1",
    "small-wood-fired-vessel-2-2",
    "small-wood-fired-vessel-2-3",
    "small-wood-fired-vessel-2-4"
  ]
},
{
  "slug": "small-wood-fired-vessel-1",
  "tall": 11.9,
  "glaze": "#422e23",
  "name": "Small Wood-fired Vessel",
  "price": 180.0,
  "was": null,
  "sold": true,
  "categories": [
    "anagama-wood-fired-pieces",
    "small-vessels"
  ],
  "details": [
    "Stoneware Vessel in Natural Ash glaze",
    "Firing: Anagama wood-fire cone 10 reduction",
    "Dimensions: 13cm x 11cm",
    "2025",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "small-wood-fired-vessel-1-1",
    "small-wood-fired-vessel-1-2",
    "small-wood-fired-vessel-2-3",
    "small-wood-fired-vessel-2-4"
  ]
},
{
  "slug": "small-wood-fired-vessel",
  "tall": 12.3,
  "glaze": "#3e2f2b",
  "name": "Small Wood-fired Vessel",
  "price": 180.0,
  "was": null,
  "sold": true,
  "categories": [
    "anagama-wood-fired-pieces",
    "small-vessels"
  ],
  "details": [
    "Stoneware Vessel in Natural Ash glaze",
    "Firing: Anagama wood-fire cone 10 reduction",
    "Dimensions: 13cm x 11cm",
    "2025",
    "This vessel is non-toxic and water-tight"
  ],
  "photos": [
    "small-wood-fired-vessel-1",
    "small-wood-fired-vessel-2",
    "small-wood-fired-vessel-3",
    "small-wood-fired-vessel-4",
    "small-wood-fired-vessel-2-3"
  ]
},
{
  "slug": "small-shino-and-woodash-jar-with-brush-stroke",
  "tall": 23.0,
  "glaze": "#4a2b14",
  "name": "Shino and Wood-ash Vessel",
  "price": 175.0,
  "was": null,
  "sold": true,
  "categories": [
    "gas-fired-pieces",
    "large-vessels"
  ],
  "details": [
    "Stoneware Jar in Shino and Wood-ash glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 17.5cm x 20cm",
    "2025",
    "This jar is food safe, microwave safe, and dishwasher safe."
  ],
  "photos": [
    "small-shino-and-woodash-jar-with-brush-stroke-1",
    "small-shino-and-woodash-jar-with-brush-stroke-2",
    "small-shino-and-woodash-jar-with-brush-stroke-3",
    "small-shino-and-woodash-jar-with-brush-stroke-4"
  ]
},
{
  "slug": "wood-fired-stoneware-vessel",
  "tall": 25.5,
  "glaze": "#393127",
  "name": "Wood-fired Stoneware Vessel",
  "price": 950.0,
  "was": null,
  "sold": false,
  "categories": [
    "anagama-wood-fired-pieces",
    "large-vessels"
  ],
  "details": [
    "Stoneware Vessel in Natural Ash Glaze",
    "Firing: Wood-fire Anagama Reduction cone 10/11",
    "Dimensions: 22cm x 25.5cm",
    "2022",
    "\"Stoneware Jar in Natural Ash Glaze\" is non-toxic and not water-tight"
  ],
  "photos": [
    "wood-fired-stoneware-vessel-1",
    "wood-fired-stoneware-vessel-2",
    "wood-fired-stoneware-vessel-3",
    "wood-fired-stoneware-vessel-4",
    "wood-fired-stoneware-vessel-5",
    "wood-fired-stoneware-vessel-6"
  ]
},
{
  "slug": "wood-fired-porcelain-vessel",
  "tall": 27.0,
  "glaze": "#472c1b",
  "name": "Wood-fired Porcelain Vessel",
  "price": 950.0,
  "was": null,
  "sold": false,
  "categories": [
    "anagama-wood-fired-pieces",
    "large-vessels"
  ],
  "details": [
    "Porcelain in Natural Ash Glaze",
    "Firing: Wood-fire Anagama Reduction cone 10/11",
    "Dimensions: 25.5cm x 27cm",
    "2022",
    "\"Wood-fired Porcelain Vessel\" is a food safe, water-tight vessel. Hand-wash only and not recommended for cooking."
  ],
  "photos": [
    "wood-fired-porcelain-vessel-1",
    "wood-fired-porcelain-vessel-2",
    "wood-fired-porcelain-vessel-3",
    "wood-fired-porcelain-vessel-4",
    "wood-fired-stoneware-vessel-6"
  ]
},
{
  "slug": "bulbous-wood-fired-jar",
  "tall": 17.7,
  "glaze": "#3c3113",
  "name": "Bulbous Wood-fired Jar",
  "price": 850.0,
  "was": null,
  "sold": false,
  "categories": [
    "anagama-wood-fired-pieces",
    "jars"
  ],
  "details": [
    "Stoneware Jar in Natural Ash Glaze",
    "Firing: Wood-fire Anagama Reduction cone 10/11",
    "Dimensions: 19cm x 16cm - 4 L",
    "2024",
    "\"Stoneware Jar in Natural Ash Glaze\" is a food safe, water-tight vessel. Hand-wash only and not recommended for cooking."
  ],
  "photos": [
    "bulbous-wood-fired-jar-1",
    "bulbous-wood-fired-jar-2",
    "bulbous-wood-fired-jar-3",
    "bulbous-wood-fired-jar-4",
    "bulbous-wood-fired-jar-5",
    "wood-fired-stoneware-vessel-6"
  ]
},
{
  "slug": "cylindrical-wood-fired-jar",
  "tall": 15.0,
  "glaze": "#4c2a16",
  "name": "Cylindrical Wood-fired Jar",
  "price": 380.0,
  "was": null,
  "sold": false,
  "categories": [
    "jars",
    "anagama-wood-fired-pieces"
  ],
  "details": [
    "Stoneware Jar with Natural Ash Glaze",
    "Firing: wood-fire Anagama Reduction, cone 10",
    "Dimensions: 12cm x 14cm - 1.5 L",
    "2024",
    "\"Cylindrical Wood-fired Jar\" is a food safe, water-tight vessel. Hand-wash recommended"
  ],
  "photos": [
    "cylindrical-wood-fired-jar-1",
    "cylindrical-wood-fired-jar-2",
    "cylindrical-wood-fired-jar-3",
    "cylindrical-wood-fired-jar-4",
    "cylindrical-wood-fired-jar-5"
  ]
},
{
  "slug": "wood-fired-whale-cup-4",
  "tall": 8.9,
  "estimated": true,
  "glaze": "#cbb8ae",
  "name": "Wood-fired Whale Cup",
  "price": 55.0,
  "was": null,
  "sold": true,
  "categories": [
    "anagama-wood-fired-pieces",
    "drinking-wares"
  ],
  "details": [
    "Stoneware form in wood-ash Glaze",
    "Firing: Cone 6 Anagama",
    "2025",
    "food safe, dishwasher safe, microwave safe, and water-tight vessel."
  ],
  "photos": [
    "wood-fired-whale-cup-4-1",
    "wood-fired-whale-cup-2-2",
    "wood-fired-whale-cup-2-3"
  ]
},
{
  "slug": "cobalt-black-and-red-bucket",
  "tall": 21.2,
  "glaze": "#4e2918",
  "name": "Cobalt Black and Red Bucket",
  "price": 350.0,
  "was": null,
  "sold": false,
  "categories": [
    "gas-fired-pieces",
    "buckets"
  ],
  "details": [
    "Stoneware form in Cobalt-Black exterior and Red interior Glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 20cm x 18cm",
    "2025",
    "This bucket is a food-safe and water-tight vessel."
  ],
  "photos": [
    "cobalt-black-and-red-bucket-1",
    "cobalt-black-and-red-bucket-2",
    "cobalt-black-and-red-bucket-3",
    "cobalt-black-and-red-bucket-4",
    "cobalt-black-and-red-bucket-5"
  ]
},
{
  "slug": "cobalt-black-bucket",
  "tall": 18.9,
  "glaze": "#2b3247",
  "name": "Cobalt Black Bucket",
  "price": 350.0,
  "was": null,
  "sold": false,
  "categories": [
    "gas-fired-pieces",
    "buckets"
  ],
  "details": [
    "Stoneware form in Cobalt-Black Glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 18.5cm x 16.5cm",
    "2025",
    "This bucket is a food-safe and water-tight vessel."
  ],
  "photos": [
    "cobalt-black-bucket-1",
    "cobalt-black-bucket-2",
    "cobalt-black-bucket-3",
    "cobalt-black-and-red-bucket-5",
    "cobalt-black-and-red-bucket-4"
  ]
},
{
  "slug": "shino-bucket-1",
  "tall": 22.0,
  "glaze": "#472c1a",
  "name": "Shino Bucket",
  "price": 125.0,
  "was": null,
  "sold": true,
  "categories": [
    "buckets",
    "gas-fired-pieces"
  ],
  "details": [
    "Stoneware form in Shino Glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 20.5cm x 19.5cm",
    "2025",
    "\"Shino Bucket\" is non-toxic and water-tight"
  ],
  "photos": [
    "shino-bucket-1-1",
    "shino-bucket-1-2",
    "shino-bucket-1-3",
    "shino-bucket-1-4",
    "shino-bucket-1-5"
  ]
},
{
  "slug": "shino-bucket",
  "tall": 19.9,
  "glaze": "#4b2a15",
  "name": "Shino Bucket",
  "price": 125.0,
  "was": null,
  "sold": true,
  "categories": [
    "gas-fired-pieces",
    "buckets"
  ],
  "details": [
    "Stoneware form in Shino Glaze",
    "Firing: Cone 10 Gas Reduction",
    "Dimensions: 24cm x 17.5cm",
    "2025",
    "\"Shino Bucket\" is non-toxic and not water-tight"
  ],
  "photos": [
    "shino-bucket-1",
    "shino-bucket-2",
    "shino-bucket-3",
    "shino-bucket-1-4",
    "shino-bucket-1-5"
  ]
}
];

// Photographs in the gallery on the home page.
const GALLERY = [
  "cylindrical-wood-fired-jar-3",
  "cobalt-black-whale-cup-1-1",
  "stoneware-and-wood-ash-bucket-1",
  "cylindrical-wood-fired-jar-1",
  "organic-form-2-1",
  "studio-3",
  "organic-form-1",
  "wood-ash-organic-vessel-2-1",
  "studio-4",
  "dancing-jar-1",
  "red-bird-pitcher-with-organic-accent-5",
  "shino-whale-cup-3-1",
  "shino-whale-cup-2-1",
  "dancing-bottle-1",
  "large-vessel-1",
  "wood-fired-whale-cup-2-1",
  "geometric-vessel-1",
  "wood-fired-whale-cup-1",
  "dancing-bottle-1-1",
  "wood-fired-whale-cup-3-1",
  "wood-fired-sake-set-1",
  "shino-whale-cup-3-4",
  "cobalt-black-organic-vessel-3-1",
  "cobalt-black-organic-vessel-2-1",
  "wood-ash-whale-cup-1",
  "cobalt-black-organic-vessel-4-1",
  "wood-ash-organic-vessel-2-3",
  "cobalt-black-organic-vessel-1-1",
  "cobalt-black-organic-vessel-1",
  "wood-ash-organic-vessel-1-2",
  "shino-vessel-with-organic-handle-accents-1",
  "sg20-tall-jar-with-expressive-strokes-1",
  "wood-ash-organic-vessel-2",
  "wood-fired-vessel-1",
  "studio-8",
  "large-shino-bucket-1",
  "bulbous-shino-vessel-1",
  "studio-9",
  "large-shino-jar-1",
  "studio-10",
  "red-bird-pitcher-with-organic-accent-1",
  "shino-jar-1",
  "shino-bucket-1-5",
  "shino-and-woodash-bucket-1",
  "large-shino-and-woodash-vessel-with-expressive-brushstroke-1",
  "cobalt-black-and-red-bucket-5",
  "small-wood-fired-vessel-2-1",
  "bulbous-wood-fired-jar-5",
  "small-wood-fired-vessel-1-1",
  "small-wood-fired-vessel-1",
  "bulbous-wood-fired-jar-1",
  "small-shino-and-woodash-jar-with-brush-stroke-1",
  "bulbous-wood-fired-jar-4",
  "wood-fired-stoneware-vessel-1",
  "wood-fired-porcelain-vessel-1",
  "large-vessel-with-expressive-brush-stroke-4",
  "wood-fired-whale-cup-4-1",
  "cobalt-black-and-red-bucket-1",
  "large-vessel-with-expressive-brush-stroke-2",
  "cobalt-black-bucket-1",
  "large-vessel-with-expressive-brush-stroke-5",
  "shino-bucket-1-1",
  "shino-bucket-1"
];

// The pots on the first screen of the home page, left to right. The third stands in the middle.
// Pots photographed on a light background suit this pale wall best.
// A pot that is only in the portfolio is written out in full, with the page it opens.
const LINEUP = ["geometric-vessel", {"name": "Organic Vessel 2", "tall": 22, "photos": ["organic-vessel-2-1"], "href": "portfolio.html#organic-vessel-2"}, "large-vessel", "dancing-bottle", "wood-ash-organic-vessel-1", "wood-ash-organic-vessel"];
