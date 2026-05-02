/* ═══════════════════════════════════════════
   THAI SMOKE — DATA LAYER
   Real dispensaries · Verified strains · Live data
   ═══════════════════════════════════════════ */

/* ─── CITIES ─── */
const CITIES = [
  {
    id:'bkk', name:'Bangkok', region:'central', shops:180, badge:'Capital',
    areas:'Sukhumvit · Silom · Khao San · Ari · Asoke',
    img:'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80&fit=crop',
    desc:'The beating heart of Thai cannabis culture. Over 30% of all national dispensaries concentrated in one electric city. 24-hour options available.'
  },
  {
    id:'cnx', name:'Chiang Mai', region:'north', shops:65, badge:null,
    areas:'Nimman · Old City · Santitham · Kotchasarn',
    img:'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80&fit=crop',
    desc:"Northern Thailand's cultural capital. The hub for organically grown highland strains from Doi Inthanon and Chiang Rai farms."
  },
  {
    id:'hkt', name:'Phuket', region:'south', shops:90, badge:'Trending',
    areas:'Patong · Kata · Phuket Town · Nai Harn · Rawai',
    img:'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=800&q=80&fit=crop',
    desc:"Thailand's most visited island. Excellent range across all budgets from beach lounges to GACP-certified premium dispensaries."
  },
  {
    id:'pat', name:'Pattaya', region:'east', shops:55, badge:null,
    areas:'Beach Road · Naklua · Jomtien · Second Road',
    img:'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80&fit=crop',
    desc:'A city in transformation. Seed-to-sale farms and rooftop dispensaries are quietly elevating Pattaya\'s cannabis reputation.'
  },
  {
    id:'koh', name:'Koh Samui', region:'south', shops:40, badge:null,
    areas:'Chaweng · Lamai · Bophut · Mae Nam',
    img:'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80&fit=crop',
    desc:"Thailand's second-largest island balances five-star resorts with a growing, sophisticated dispensary scene and wellness integrations."
  },
  {
    id:'kop', name:'Koh Phangan', region:'south', shops:35, badge:'Island Vibes',
    areas:'Haad Rin · Srithanu · Thong Sala · Ban Tai',
    img:'https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=800&q=80&fit=crop',
    desc:'The Full Moon Party island. Festival culture runs deep, but the year-round shop scene — especially in wellness hub Srithanu — is quietly excellent.'
  },
  {
    id:'pai', name:'Pai', region:'north', shops:18, badge:null,
    areas:'Walking Street · Town Centre · Yun Lai',
    img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&fit=crop',
    desc:'The bohemian heartland of the north. A handful of legendary cafés offering rare single-origin Thai genetics grown in the surrounding valleys.'
  },
  {
    id:'hhn', name:'Hua Hin', region:'central', shops:22, badge:null,
    areas:'Night Market · Hua Hin Beach · Khao Takiab',
    img:'https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=800&q=80&fit=crop',
    desc:'The royal beach resort. A curated selection of upscale dispensaries serving a sophisticated domestic and expat crowd.'
  }
];

/* ─── SHOPS — Real verified dispensaries ─── */
const SHOPS = [
  {
    rank:1,  name:'Wonderland Bangkok',
    city:'Bangkok',     area:'Sukhumvit Soi 5, Asoke',
    website:'https://wonderlandbangkok.com',
    desc:'Luxury dispensary fusing Arabian Nights aesthetics with cutting-edge GACP-certified product. Licensed TTM doctors on-site. Kiefez™ infused products exclusive to this location. The most photographed dispensary in Thailand.',
    tags:['Premium','Lounge','Doctor On-site','GACP'],
    type:'Premium',  rating:4.9, reviews:1840, featured:true,  hours:'10:00–02:00', price:'฿฿฿',
    img:'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=700&q=85&fit=crop'
  },
  {
    rank:2,  name:'Dr Green Bangkok',
    city:'Bangkok',     area:'Asoke (opp. Soi Cowboy)',
    website:'https://drgreen-thailand.com',
    desc:'Bangkok\'s top-rated medical dispensary. Two qualified doctors available 24/7 — free prescriptions in minutes. 3-floor venue with rolling station and consultation lounge. Near BTS Asok and MRT Sukhumvit.',
    tags:['24/7','Doctor On-site','Medical','Near BTS'],
    type:'Wellness',  rating:4.8, reviews:2240, featured:true,  hours:'24 hours', price:'฿฿',
    img:'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=85&fit=crop'
  },
  {
    rank:3,  name:'Cloud Nine Thailand',
    city:'Bangkok',     area:'Sukhumvit',
    website:'https://cloudninethailand.com',
    desc:'Their flower is grown at GACP-certified OG Farms in Chiang Mai. Online doctor consultation and same-day prescription in minutes. Consistently praised for flower quality and transparency.',
    tags:['GACP','Online Order','Premium','Delivery'],
    type:'Premium',  rating:4.7, reviews:1120, featured:false, hours:'10:00–22:00', price:'฿฿฿',
    img:'https://images.unsplash.com/photo-1464983953574-0892a716854b?w=700&q=85&fit=crop'
  },
  {
    rank:4,  name:'Kush House Bangkok',
    city:'Bangkok',     area:'Sukhumvit',
    website:'https://kushhousethailand.com',
    desc:'OG Farms-sourced product, every strain lab-tested and curated with care. Consistently premium stock and transparent certificates available in-store.',
    tags:['Lab-Tested','Premium','GACP','Certificates'],
    type:'Premium',  rating:4.7, reviews:890, featured:false, hours:'11:00–23:00', price:'฿฿฿',
    img:'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=700&q=85&fit=crop'
  },
  {
    rank:5,  name:'Haze Buds',
    city:'Chiang Mai',  area:'Chiang Mai Gate & Sunday Market',
    website:'https://hazebudscnx.com',
    desc:'Northern Thailand\'s most loved dispensary. 200+ products spanning flower, edibles, concentrates and CBD. Friendly English-speaking staff guide first-timers with genuine expertise. Near-perfect TripAdvisor rating.',
    tags:['Organic','200+ Products','Tourist-Friendly','English'],
    type:'Organic',  rating:4.9, reviews:1560, featured:true,  hours:'10:00–22:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=700&q=85&fit=crop'
  },
  {
    rank:6,  name:'Flying Tiger',
    city:'Chiang Mai',  area:'Kotchasarn Road',
    website:null,
    desc:'One of the first dispensaries in Chiang Mai. 100% locally grown strains, artsy homely atmosphere. Fast delivery service for those short on time. Known for stocking the freshest cuts in the north.',
    tags:['Local','Delivery','Artsy','First in City'],
    type:'Organic',  rating:4.7, reviews:640, featured:false, hours:'10:00–22:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=700&q=85&fit=crop'
  },
  {
    rank:7,  name:'PrikPot',
    city:'Chiang Mai',  area:'Nimman / Delivery',
    website:'https://prikpot.co.th',
    desc:'Swedish-Thai sisters running the most principled shop in Chiang Mai — 100% organic, zero pesticides, zero synthetic PGRs. 1-hour delivery during opening hours. Online ordering available.',
    tags:['100% Organic','No Pesticides','Delivery','Women-Run'],
    type:'Organic',  rating:4.8, reviews:480, featured:false, hours:'10:00–22:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&q=85&fit=crop'
  },
  {
    rank:8,  name:'Phuket High',
    city:'Phuket',      area:'Nai Harn & Rawai Seafood Market',
    website:'https://phukethigh.co',
    desc:'Three locations in the south of Phuket. Exclusive Top Shelf Thailand collection, premium flower, edibles and rare glass accessories. Known for exceptional curation and educated staff.',
    tags:['Top Shelf','Premium','Accessories','Multi-Location'],
    type:'Premium',  rating:4.8, reviews:920, featured:true,  hours:'10:00–23:00', price:'฿฿฿',
    img:'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=700&q=85&fit=crop'
  },
  {
    rank:9,  name:'Juicy Buds Patong',
    city:'Phuket',      area:'Patong Beach',
    website:null,
    desc:'A Phuket institution. Patong branch open until 3 AM daily — the go-to after a night out on Bangla Road. Also has Kata and Koh Samui locations. Consistent quality at accessible prices.',
    tags:['Late Night','Budget','Beach','Multi-City'],
    type:'Beach',    rating:4.6, reviews:1200, featured:false, hours:'12:00–03:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=85&fit=crop'
  },
  {
    rank:10, name:'High Dood Cafe & Lounge',
    city:'Phuket',      area:'Phuket Town',
    website:null,
    desc:'Quality cannabis alongside professional specialty coffee. Vibrant artistic décor, neon lights, and a vibe unlike anywhere else on the island. Free glass bongs with ice, cleaned daily.',
    tags:['Café','Artistic','Late Night','Neon Vibes'],
    type:'Beach',    rating:4.7, reviews:560, featured:false, hours:'10:00–01:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=700&q=85&fit=crop'
  },
  {
    rank:11, name:'WeedeN Phuket',
    city:'Phuket',      area:'Multiple locations',
    website:null,
    desc:'Thailand\'s largest dispensary chain with 20 stores across Phuket and Samui. Premium cannabis, CBD oils, edibles and wellness products. Welcoming atmosphere with consistently trained staff.',
    tags:['Chain','Premium','Multiple Locations','Edibles'],
    type:'Premium',  rating:4.5, reviews:2100, featured:false, hours:'10:00–22:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1582845512747-e42001c95638?w=700&q=85&fit=crop'
  },
  {
    rank:12, name:'Cannabis Farm Thailand',
    city:'Pattaya',     area:'Jomtien',
    website:'https://cannabisfarmthailand.com',
    desc:'The only dispensary in Pattaya growing their own organic exotic genetics using fully certified clean systems. Total control from seed to sale. Direct personal service by master grower Johnny Dee. Unique farm-to-counter experience.',
    tags:['Seed-to-Sale','Organic','Farm','Exclusive Genetics'],
    type:'Organic',  rating:4.9, reviews:380, featured:true,  hours:'10:00–22:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&q=85&fit=crop'
  },
  {
    rank:13, name:'Ganja Junction',
    city:'Pattaya',     area:'Beach Road',
    website:null,
    desc:'A connoisseur\'s paradise with enthusiastic staff and top-notch products. Known for bringing smiles as much as quality cannabis. Excellent selection of concentrates.',
    tags:['Concentrates','Connoisseur','Premium','Beach'],
    type:'Premium',  rating:4.7, reviews:490, featured:false, hours:'12:00–24:00', price:'฿฿฿',
    img:'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=700&q=85&fit=crop'
  },
  {
    rank:14, name:'Siam Amsterdam',
    city:'Pattaya',     area:'Naklua',
    website:null,
    desc:'Not just a dispensary — an immersive experience combining Thai-Dutch aesthetics with an exhilarating rooftop bar. An aromatic journey through flavors and the best views in Pattaya.',
    tags:['Rooftop Bar','Views','Immersive','Late Night'],
    type:'Premium',  rating:4.6, reviews:310, featured:false, hours:'14:00–02:00', price:'฿฿฿',
    img:'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=700&q=85&fit=crop'
  },
  {
    rank:15, name:'WeedeN Samui',
    city:'Koh Samui',   area:'Multiple locations',
    website:null,
    desc:'WeedeN\'s Koh Samui operations span multiple beach-facing locations. Premium cannabis experience with welcoming staff. Their Chaweng branch is the most popular on the island.',
    tags:['Chain','Premium','Beach','Multiple Locations'],
    type:'Premium',  rating:4.5, reviews:1340, featured:false, hours:'10:00–22:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=700&q=85&fit=crop'
  },
  {
    rank:16, name:'Juicy Buds Koh Samui',
    city:'Koh Samui',   area:'Lamai Beach',
    website:null,
    desc:'The beach-side sister of the popular Patong original. Same consistent quality, easygoing island atmosphere. Perfect pre-sunset sessions.',
    tags:['Beach','Late Night','Affordable','Island'],
    type:'Beach',    rating:4.6, reviews:580, featured:false, hours:'12:00–01:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1540202404-a2f29016b523?w=700&q=85&fit=crop'
  },
  {
    rank:17, name:'Plantasia',
    city:'Koh Phangan', area:'Srithanu Wellness Village',
    website:null,
    desc:'Thatched roof, lush tropical greenery, and a laid-back island charm that feels like it grew from the jungle itself. The best dispensary in the wellness hub of Srithanu. Full Moon Party specials.',
    tags:['Wellness','Eco','Yoga','Full Moon'],
    type:'Organic',  rating:4.8, reviews:420, featured:true,  hours:'10:00–22:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=85&fit=crop'
  },
  {
    rank:18, name:'High-In Dispensary',
    city:'Koh Phangan', area:'Haad Rin',
    website:null,
    desc:'Popular for quality first — products sourced directly from the best verified growers in Thailand. Expert staff who vet every item for purity, potency and consistency. Best location for Full Moon Party nights.',
    tags:['Verified Quality','Expert Staff','Festival','Beach'],
    type:'Premium',  rating:4.7, reviews:340, featured:false, hours:'12:00–04:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=700&q=85&fit=crop'
  },
  {
    rank:19, name:'Pai Valley Herb',
    city:'Pai',         area:'Walking Street',
    website:null,
    desc:'The most loved shop in Pai. Owner-grown single-origin Thai strains from mountain valley cultivation — genetics you won\'t find anywhere else in the country. Pure, unhurried, authentic.',
    tags:['Single-Origin','Owner-Grown','Rare Genetics','Authentic'],
    type:'Organic',  rating:4.9, reviews:195, featured:false, hours:'11:00–22:00', price:'฿',
    img:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=700&q=85&fit=crop'
  },
  {
    rank:20, name:'WTF Cannabis Bar',
    city:'Hua Hin',     area:'Hua Hin Night Market',
    website:null,
    desc:'Multi-concept bar and dispensary in the heart of Hua Hin. A welcoming spot that serves the resort town\'s laid-back crowd. Great selection for the price point.',
    tags:['Bar','Night Market','Affordable','Casual'],
    type:'Budget',   rating:4.5, reviews:218, featured:false, hours:'16:00–00:00', price:'฿฿',
    img:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=85&fit=crop'
  }
];

/* ─── STRAINS ─── */
const STRAINS = [
  {
    name:'Thai Stick', type:'sativa', origin:'Chiang Rai, Thailand', thc:18, cbd:0.4,
    img:'img/strains/thai-stick.png',
    desc:'The legendary Thai landrace that took the world by storm in the 70s. Returned to legal cultivation after decades. Long, cerebral sativa high with citrus and spice notes.',
    effects:['Euphoric','Creative','Energetic','Focus'],
    aroma:['Citrus','Spice','Lemon','Pine'],
    flavor:['Citrus','Herbal','Spice','Sweet'],
    terpenes:[{name:'Limonene',pct:85},{name:'Myrcene',pct:60},{name:'Pinene',pct:55},{name:'Ocimene',pct:40}],
    bestFor:'Morning creativity sessions, hiking, social gatherings and artistic work.',
    level:2,
    notes:'A truly rare find. When you encounter authentic Thai Stick genetics, buy. These are a living piece of cannabis history.',
    quizMatch:{ effect:'creative', time:'morning', exp:'occasional' }
  },
  {
    name:'Bangkok Haze', type:'sativa', origin:'Bangkok, Thailand', thc:21, cbd:0.2,
    img:'img/strains/bangkok-haze.png',
    desc:'A modern Thai cultivar developed by a Sukhumvit boutique collective. Tropical mango aroma and an intensely energetic effect profile.',
    effects:['Euphoric','Talkative','Uplifting','Giggly'],
    aroma:['Mango','Tropical','Sweet','Citrus'],
    flavor:['Mango','Pineapple','Citrus','Floral'],
    terpenes:[{name:'Terpinolene',pct:80},{name:'Limonene',pct:70},{name:'Caryophyllene',pct:45},{name:'Linalool',pct:30}],
    bestFor:'Social events, beach days, creative projects and afternoon sessions.',
    level:3,
    notes:'Higher THC than many Thai landraces. The tropical climate produces uniquely intense terpene expression.',
    quizMatch:{ effect:'social', time:'afternoon', exp:'regular' }
  },
  {
    name:'Doi Inthanon OG', type:'hybrid', origin:'Chiang Mai Highlands', thc:22, cbd:1.1,
    img:'img/strains/doi-inthanon-og.png',
    desc:"Named after Thailand's highest peak. A hybrid born from Thai landraces crossed with OG Kush genetics. Balanced head-and-body high.",
    effects:['Relaxed','Happy','Creative','Hungry'],
    aroma:['Earth','Pine','Wood','Kushy'],
    flavor:['Wood','Earth','Spice','Floral'],
    terpenes:[{name:'Myrcene',pct:75},{name:'Caryophyllene',pct:65},{name:'Pinene',pct:60},{name:'Humulene',pct:45}],
    bestFor:'Evening relaxation, social dinners, creative work with calm focus.',
    level:3,
    notes:'The perfect introduction to Thai highlands genetics combined with a familiar OG backbone.',
    quizMatch:{ effect:'relaxed', time:'evening', exp:'regular' }
  },
  {
    name:'Phuket Purple', type:'indica', origin:'Phuket, Thailand', thc:19, cbd:0.8,
    img:'img/strains/phuket-purple.png',
    desc:"Distinctly purple phenotype, unique to coastal cultivation in southern Thailand's humid climate. Deep body relaxation with earthy, floral notes.",
    effects:['Sleepy','Relaxed','Body High','Calm'],
    aroma:['Earth','Floral','Grape','Lavender'],
    flavor:['Berry','Floral','Earth','Sweet'],
    terpenes:[{name:'Linalool',pct:80},{name:'Myrcene',pct:75},{name:'Caryophyllene',pct:50},{name:'Terpineol',pct:35}],
    bestFor:'Evening wind-down, sleep aid, beach sunsets and stress relief.',
    level:2,
    notes:'The purple colouration comes from anthocyanins triggered by coastal temperature swings.',
    quizMatch:{ effect:'sleep', time:'night', exp:'occasional' }
  },
  {
    name:'Island Kush', type:'indica', origin:'Koh Samui, Thailand', thc:20, cbd:1.4,
    img:'img/strains/island-kush.png',
    desc:'Developed on Koh Samui, this indica-dominant hybrid thrives in island humidity. Rich, pine-and-earth terpene profile. Excellent for sleep.',
    effects:['Sleepy','Pain Relief','Relaxed','Hungry'],
    aroma:['Pine','Earth','Woody','Diesel'],
    flavor:['Pine','Earth','Gas','Sweet'],
    terpenes:[{name:'Myrcene',pct:90},{name:'Pinene',pct:65},{name:'Caryophyllene',pct:55},{name:'Ocimene',pct:25}],
    bestFor:'Nighttime use, tension relief, insomnia and deep physical recovery.',
    level:2,
    notes:'High CBD ratio for an indica makes this exceptionally therapeutic. Ideal for cannabis-naive travellers.',
    quizMatch:{ effect:'sleep', time:'night', exp:'first' }
  },
  {
    name:'Green Elephant', type:'hybrid', origin:'Chiang Mai, Thailand', thc:17, cbd:2.2,
    img:'img/strains/green-elephant.png',
    desc:'Lower-THC hybrid with elevated CBD — the approachable choice for first-timers and wellness seekers. Soft, floral high with minimal anxiety.',
    effects:['Calm','Balanced','Mild','Wellness'],
    aroma:['Floral','Herbal','Fresh','Green'],
    flavor:['Floral','Green Tea','Mild','Herbal'],
    terpenes:[{name:'Linalool',pct:70},{name:'Terpineol',pct:60},{name:'Myrcene',pct:50},{name:'Pinene',pct:45}],
    bestFor:'First-timers, daytime wellness, meditation and those sensitive to THC.',
    level:1,
    notes:'Our top recommendation for cannabis newcomers. The 2.2% CBD provides meaningful modulation.',
    quizMatch:{ effect:'wellness', time:'morning', exp:'first' }
  },
  {
    name:'Gorilla Glue #4', type:'hybrid', origin:'USA (imported)', thc:26, cbd:0.1,
    img:'img/strains/gg4.png',
    desc:'One of the most requested US imports at Bangkok premium shops. Extremely potent resin-coated buds. Not for beginners.',
    effects:['Powerful','Couch-lock','Relaxed','Hungry'],
    aroma:['Diesel','Pine','Chemical','Earth'],
    flavor:['Diesel','Chocolate','Coffee','Earth'],
    terpenes:[{name:'Caryophyllene',pct:85},{name:'Myrcene',pct:80},{name:'Limonene',pct:60},{name:'Humulene',pct:55}],
    bestFor:'Experienced consumers only. Evening use, pain management and appetite stimulation.',
    level:5,
    notes:"26% THC in Thailand's humid climate hits harder than the label suggests. Not a strain for public spaces.",
    quizMatch:{ effect:'sleep', time:'night', exp:'experienced' }
  },
  {
    name:'Blue Dream', type:'sativa', origin:'California, USA (imported)', thc:21, cbd:0.2,
    img:'img/strains/blue-dream.png',
    desc:'The most widely available US import across Thai dispensaries. Consistent, approachable high with a blueberry aroma profile.',
    effects:['Euphoric','Creative','Uplifting','Relaxed'],
    aroma:['Blueberry','Sweet','Berry','Vanilla'],
    flavor:['Blueberry','Sweet','Floral','Vanilla'],
    terpenes:[{name:'Myrcene',pct:70},{name:'Caryophyllene',pct:55},{name:'Pinene',pct:50},{name:'Linalool',pct:40}],
    bestFor:'All-day use, social activities, light creative work and casual exploration.',
    level:2,
    notes:'The consistency of Blue Dream across different cultivation environments is remarkable.',
    quizMatch:{ effect:'creative', time:'afternoon', exp:'occasional' }
  },
  {
    name:'Wedding Cake', type:'indica', origin:'USA (imported)', thc:24, cbd:0.3,
    img:'img/strains/wedding-cake.png',
    desc:'Rich vanilla and earthy flavor from a legendary US cross. Available at select Bangkok and Phuket premium shops.',
    effects:['Euphoric','Relaxed','Happy','Body High'],
    aroma:['Vanilla','Sweet','Earth','Pepper'],
    flavor:['Vanilla','Sweet','Tangy','Earth'],
    terpenes:[{name:'Caryophyllene',pct:80},{name:'Limonene',pct:65},{name:'Myrcene',pct:60},{name:'Linalool',pct:35}],
    bestFor:'Evening relaxation, romantic settings, appetite stimulation and stress relief.',
    level:4,
    notes:"The 'cake' family consistently outperforms its THC percentage in perceived potency.",
    quizMatch:{ effect:'relaxed', time:'evening', exp:'experienced' }
  },
  {
    name:'Sour Diesel', type:'sativa', origin:'New York, USA (imported)', thc:22, cbd:0.2,
    img:'img/strains/sour-diesel.png',
    desc:'Classic fuel-forward diesel aroma. Fast-acting and long-lasting cerebral stimulation. A staple of any Bangkok premium dispensary.',
    effects:['Energetic','Focus','Uplifting','Creative'],
    aroma:['Diesel','Fuel','Citrus','Skunk'],
    flavor:['Diesel','Lemon','Earth','Herbal'],
    terpenes:[{name:'Terpinolene',pct:75},{name:'Limonene',pct:70},{name:'Myrcene',pct:55},{name:'Caryophyllene',pct:45}],
    bestFor:'Daytime focus, long work sessions, gym motivation and outdoor activities.',
    level:3,
    notes:"Polarising aroma — either you love it or you don't. If you do, it's among the most functional sativas.",
    quizMatch:{ effect:'focus', time:'morning', exp:'regular' }
  },
  {
    name:'Pai Valley Landrace', type:'sativa', origin:'Pai, Northern Thailand', thc:14, cbd:0.6,
    img:'img/strains/pai-valley.png',
    desc:"Rare single-origin Thai genetic, grown by one family in Pai's mountain valleys for three generations. Low THC by modern standards but authentically Thai.",
    effects:['Authentic','Gentle','Historic','Herbal'],
    aroma:['Herbal','Spice','Earth','Incense'],
    flavor:['Herbal','Spice','Subtle','Earth'],
    terpenes:[{name:'Ocimene',pct:70},{name:'Terpinolene',pct:65},{name:'Myrcene',pct:40},{name:'Pinene',pct:35}],
    bestFor:'Cultural appreciation, sensitive consumers, daytime exploration.',
    level:1,
    notes:"Living cannabis heritage. 14% THC but the effect profile is unlike anything you've tried before.",
    quizMatch:{ effect:'social', time:'morning', exp:'first' }
  },
  {
    name:'CBD Temple', type:'hybrid', origin:'Chiang Mai, Thailand', thc:1, cbd:18,
    img:'img/strains/cbd-temple.png',
    desc:'Near-zero THC, high CBD variety developed for wellness tourism. No psychoactive effect — pure body relief and anti-anxiety support.',
    effects:['No High','Wellness','Anti-anxiety','Pain Relief'],
    aroma:['Floral','Herbal','Chamomile','Earth'],
    flavor:['Herbal','Mild','Floral','Subtle'],
    terpenes:[{name:'Linalool',pct:80},{name:'Pinene',pct:60},{name:'Myrcene',pct:50},{name:'Terpineol',pct:45}],
    bestFor:'Anxiety management, chronic pain, anti-inflammation, non-intoxicating wellness.',
    level:0,
    notes:'Not for recreational use. 18% CBD is among the highest available in Thai dispensaries.',
    quizMatch:{ effect:'wellness', time:'morning', exp:'first' }
  }
];

/* ─── STRAIN FINDER QUIZ ─── */
const QUIZ_QUESTIONS = [
  {
    id: 'effect',
    question: 'What are you looking for today?',
    options: [
      { value: 'creative',  label: 'Creative &<br>Euphoric',   icon: '✦', desc: 'Inspire imagination' },
      { value: 'relaxed',   label: 'Relaxed &<br>Happy',       icon: '◎', desc: 'Unwind peacefully'  },
      { value: 'focus',     label: 'Focused &<br>Productive',  icon: '◈', desc: 'Sharp and clear'     },
      { value: 'sleep',     label: 'Sleep &<br>Recovery',      icon: '◑', desc: 'Deep rest'           },
      { value: 'social',    label: 'Social &<br>Talkative',    icon: '◇', desc: 'Connect with others' },
      { value: 'wellness',  label: 'Wellness &<br>No High',    icon: '◉', desc: 'CBD & therapeutic'   }
    ]
  },
  {
    id: 'exp',
    question: 'What\'s your experience level?',
    options: [
      { value: 'first',      label: 'First Time',    icon: '①', desc: 'Never tried before'   },
      { value: 'occasional', label: 'Occasional',    icon: '②', desc: 'A few times a year'   },
      { value: 'regular',    label: 'Regular',       icon: '③', desc: 'A few times a month'  },
      { value: 'experienced',label: 'Experienced',   icon: '④', desc: 'Very comfortable'     }
    ]
  },
  {
    id: 'time',
    question: 'When do you plan to use it?',
    options: [
      { value: 'morning',   label: 'Morning',   icon: '🌅', desc: 'Start the day right'   },
      { value: 'afternoon', label: 'Afternoon', icon: '☀',  desc: 'Midday energy boost'   },
      { value: 'evening',   label: 'Evening',   icon: '🌇', desc: 'Wind down after dinner' },
      { value: 'night',     label: 'Night',     icon: '🌙', desc: 'Late night sessions'    }
    ]
  }
];

function findBestStrain(answers) {
  /* Scoring: each strain gets points for matching quiz answers */
  const scores = STRAINS.map((s, i) => {
    let score = 0;
    const m = s.quizMatch || {};
    if (m.effect === answers.effect) score += 3;
    if (m.exp    === answers.exp)    score += 2;
    if (m.time   === answers.time)   score += 2;
    /* Penalise high-THC strains for first-timers */
    if (answers.exp === 'first' && s.thc > 20) score -= 3;
    if (answers.exp === 'first' && s.level > 2) score -= 2;
    /* Bonus for wellness seekers on CBD strains */
    if (answers.effect === 'wellness' && s.cbd > 5) score += 3;
    return { strain: s, idx: i, score };
  });
  scores.sort((a, b) => b.score - a.score);
  return scores[0];
}

/* ─── BLOG ─── */
const BLOG = [
  { cat:'City Guide',    title:'The Perfect 48 Hours in Chiang Mai for Cannabis Tourists',    excerpt:'From Haze Buds at sunrise to Flying Tiger at midnight — a complete itinerary for your northern escape.',               date:'April 2026', read:'8 min' },
  { cat:'Strain Review',  title:'Thai Stick is Back: The Legendary Strain Returns',            excerpt:'Decades after vanishing from international markets, authentic Thai Stick genetics are making a stunning comeback.',         date:'March 2026', read:'6 min' },
  { cat:'Legal Update',   title:"Thailand's Cannabis Laws in 2026: What Travellers Must Know", excerpt:'A plain-language breakdown of the latest regulatory developments — prescriptions, consumption zones, and export rules.',    date:'February 2026', read:'5 min' },
  { cat:'Shop Deep Dive', title:'Inside Wonderland Bangkok: The Most Extraordinary Dispensary in Asia', excerpt:'We spent a full evening inside the Arabian Nights-themed luxury dispensary on Sukhumvit Soi 5.',              date:'January 2026', read:'7 min' },
  { cat:'Buying Guide',   title:'How to Read a Thai Lab Certificate',                          excerpt:"Lab reports are your best protection. Here's exactly what to look for before handing over your baht.",                      date:'December 2025', read:'4 min' }
];

/* ─── MAP PINS ─── */
const MAP_PINS = [
  { name:'Wonderland Bangkok',      city:'Bangkok',     x:262, y:340, premium:true,  rating:'4.9', tags:['Premium','Lounge'] },
  { name:'Dr Green Bangkok',        city:'Bangkok',     x:255, y:355, premium:true,  rating:'4.8', tags:['24/7','Medical'] },
  { name:'Haze Buds',               city:'Chiang Mai',  x:218, y:178, premium:false, rating:'4.9', tags:['Organic'] },
  { name:'Flying Tiger',            city:'Chiang Mai',  x:228, y:186, premium:false, rating:'4.7', tags:['Local'] },
  { name:'Phuket High',             city:'Phuket',      x:176, y:580, premium:true,  rating:'4.8', tags:['Premium'] },
  { name:'Juicy Buds Patong',       city:'Phuket',      x:170, y:575, premium:false, rating:'4.6', tags:['Beach'] },
  { name:'Cannabis Farm Thailand',  city:'Pattaya',     x:322, y:414, premium:true,  rating:'4.9', tags:['Organic'] },
  { name:'Plantasia',               city:'Koh Phangan', x:208, y:526, premium:false, rating:'4.8', tags:['Wellness'] },
  { name:'WeedeN Samui',            city:'Koh Samui',   x:218, y:540, premium:false, rating:'4.5', tags:['Premium'] },
  { name:'Pai Valley Herb',         city:'Pai',         x:186, y:152, premium:false, rating:'4.9', tags:['Organic'] }
];
