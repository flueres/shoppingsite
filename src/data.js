const make = (id, name, brand, category, price, originalPrice, rating, reviews, image, description, specs, featured=false, isNew=false) => ({ id, name, brand, category, price, originalPrice, discount: Math.round((1-price/originalPrice)*100), rating, reviews, image, description, specs, featured, isNew, stock: true, colors: ['Space Black','Silver'] });

export const categories = [
  {id:'laptops',name:'Laptops',eyebrow:'Power to do more',image:'photo-1496181133206-80ce9b88a853'},
  {id:'smartphones',name:'Smartphones',eyebrow:'Your world, connected',image:'photo-1511707171634-5f897ff02aa9'},
  {id:'audio',name:'Audio',eyebrow:'Hear every detail',image:'photo-1505740420928-5e560c06d30e'},
  {id:'gaming',name:'Gaming',eyebrow:'Play without limits',image:'photo-1593305841991-05c297ba4575'},
  {id:'keyboards',name:'Keyboards',eyebrow:'A better way to work',image:'photo-1587829741301-dc798b83add3'},
  {id:'mice',name:'Mice',eyebrow:'Made for precision',image:'photo-1527814050087-3793815479db'},
  {id:'monitors',name:'Monitors',eyebrow:'See the bigger picture',image:'photo-1527443224154-c4a3942d3acf'},
  {id:'smartwatches',name:'Smartwatches',eyebrow:'A little more in reach',image:'photo-1523275335684-37898b6baf30'},
  {id:'accessories',name:'Accessories',eyebrow:'Small things. Big difference.',image:'photo-1625842268584-8f3296236761'},
  {id:'tablets',name:'Tablets',eyebrow:'Room to imagine',image:'photo-1544244015-0df4b3ffc6b0'}
];
const photo = (id, w=900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
export const products = [
 make('macbook-air-m4','MacBook Air 13-inch (M4)','Apple','laptops',114900,124900,4.8,326,photo('photo-1517336714731-489689fd1ca8'),'Supercharged by the M4 chip, MacBook Air makes work and play fly.','13.6-inch Liquid Retina · Apple M4 · 16GB memory · 256GB SSD',true,true),
 make('asus-vivobook-s15','Vivobook S 15 OLED','ASUS','laptops',89990,109990,4.5,184,photo('photo-1496181133206-80ce9b88a853'),'Thoughtfully designed for life on the move, with an incredible OLED display.','15.6-inch 3K OLED · Intel Core Ultra 7 · 16GB · 1TB SSD',true,true),
 make('hp-pavilion-plus','Pavilion Plus 14','HP','laptops',74990,89990,4.4,212,photo('photo-1588872657578-7efd1f1555ed'),'A polished everyday laptop with vivid visuals and dependable performance.','14-inch 2.2K IPS · Intel Core i5 · 16GB · 512GB SSD',false),
 make('lenovo-ideapad-slim','IdeaPad Slim 5','Lenovo','laptops',67990,79990,4.3,139,photo('photo-1496181133206-80ce9b88a853'),'A slim companion for ideas, projects and everything in between.','14-inch WUXGA · AMD Ryzen 7 · 16GB · 512GB SSD'),
 make('asus-rog-zephyrus','ROG Zephyrus G14','ASUS','laptops',164990,189990,4.7,96,photo('photo-1593642632823-8f785ba67e45'),'Desktop-class gaming power in a remarkably refined, portable design.','14-inch OLED 120Hz · Ryzen 9 · RTX 4060 · 1TB SSD',true),
 make('iphone-16','iPhone 16','Apple','smartphones',69900,79900,4.8,842,photo('photo-1592750475338-74b7b21085ab'),'A camera-ready all-day companion with the A18 chip and Apple Intelligence.','6.1-inch Super Retina XDR · A18 · 128GB · Dual camera',true,true),
 make('galaxy-s25','Galaxy S25','Samsung','smartphones',80999,85999,4.7,514,photo('photo-1511707171634-5f897ff02aa9'),'Galaxy AI helps you get more from every moment, day or night.','6.2-inch Dynamic AMOLED 2X · Snapdragon 8 Elite · 256GB'),
 make('oneplus-13','OnePlus 13','OnePlus','smartphones',69999,72999,4.6,291,photo('photo-1598327105666-5b89351aff97'),'A fast, fluid flagship experience with a Hasselblad camera system.','6.82-inch QHD+ 120Hz · Snapdragon 8 Elite · 16GB · 512GB',true),
 make('pixel-9','Pixel 9','Google','smartphones',74999,79999,4.5,230,photo('photo-1598327105666-5b89351aff97'),'Helpful Google AI and a beautiful camera, made for everyday life.','6.3-inch OLED · Google Tensor G4 · 12GB · 256GB'),
 make('logitech-g-pro-x','G PRO X SUPERLIGHT 2','Logitech G','gaming',13995,15995,4.8,1260,photo('photo-1527814050087-3793815479db'),'A precision engineered wireless gaming mouse, trusted by champions.','60g design · HERO 2 sensor · LIGHTSPEED wireless · 95h battery',true),
 make('logitech-g502','G502 X LIGHTSPEED','Logitech G','mice',12995,14995,4.7,980,photo('photo-1615663245857-ac93bb7c39e7'),'The iconic G502 design, reinvented with LIGHTFORCE hybrid switches.','LIGHTFORCE switches · 25K sensor · 13 programmable controls'),
 make('razer-deathadder','DeathAdder V3 Pro','Razer','mice',11999,14999,4.6,622,photo('photo-1527814050087-3793815479db'),'Ultra-lightweight ergonomics for control that feels effortless.','63g ultra-light · Focus Pro 30K sensor · HyperSpeed Wireless'),
 make('mx-master-3s','MX Master 3S','Logitech','mice',8995,10995,4.7,1850,photo('photo-1615663245857-ac93bb7c39e7'),'A remarkably quiet, tactile mouse for precision across every workflow.','8K DPI · MagSpeed scroll · 70-day battery · USB-C'),
 make('mx-keys-s','MX Keys S','Logitech','keyboards',9995,11995,4.7,740,photo('photo-1587829741301-dc798b83add3'),'A low-profile keyboard with a satisfying, fluid typing experience.','Smart illumination · 3-device pairing · USB-C rechargeable',true),
 make('keychron-k2','Keychron K2 Pro','Keychron','keyboards',8499,9999,4.6,410,photo('photo-1595225476474-87563907a212'),'A compact mechanical keyboard that is ready for any desk setup.','75% layout · Hot-swappable · Bluetooth 5.1 · Mac/Windows'),
 make('redragon-k552','K552 Kumara','Redragon','keyboards',3199,4499,4.4,905,photo('photo-1595225476474-87563907a212'),'A compact mechanical keyboard with durable switches and RGB lighting.','87-key TKL · Blue mechanical switches · Metal frame'),
 make('zeb-max-pro','Max Pro Mechanical Keyboard','Zebronics','keyboards',2499,3999,4.2,372,photo('photo-1587829741301-dc798b83add3'),'A full-featured mechanical keyboard for a more considered setup.','104 keys · Outemu switches · RGB backlight'),
 make('sony-wh1000xm5','WH-1000XM5','Sony','audio',26990,29990,4.8,1450,photo('photo-1546435770-a3e426bf472b'),'Exceptional noise cancellation, brilliant sound and everyday comfort.','30-hour battery · Adaptive NC · Multipoint Bluetooth',true),
 make('airpods-pro-2','AirPods Pro (2nd generation)','Apple','audio',24900,26900,4.7,2100,photo('photo-1603351154351-5e2d0600bb77'),'Immersive sound and intelligent noise control, beautifully simple.','Active Noise Cancellation · USB-C MagSafe case · IP54',false,true),
 make('jbl-live-770nc','JBL Live 770NC','JBL','audio',9999,14999,4.5,617,photo('photo-1505740420928-5e560c06d30e'),'Rich JBL sound and adaptive noise cancelling that goes all day.','65-hour battery · Adaptive NC · Bluetooth 5.3'),
 make('nothing-ear','Nothing Ear','Nothing','audio',11999,14999,4.5,330,photo('photo-1590658268037-6bf12165a8df'),'Distinctive design meets deeply personal, high-resolution sound.','Hi-Res audio · Adaptive ANC · Wireless charging'),
 make('lg-ultragear-27','UltraGear 27GR75Q','LG','monitors',24999,32999,4.6,548,photo('photo-1527443224154-c4a3942d3acf'),'Get into the game with fast refresh rates and rich QHD detail.','27-inch QHD IPS · 165Hz · 1ms · G-SYNC Compatible',true),
 make('samsung-viewfinity','ViewFinity S6 27-inch','Samsung','monitors',22999,29999,4.4,292,photo('photo-1527443224154-c4a3942d3acf'),'More room for your ideas on a sharp, expansive QHD display.','27-inch QHD IPS · 100Hz · USB-C 65W · HDR10'),
 make('acer-nitro-xv','Nitro XV272U V3','Acer','monitors',19999,26999,4.5,379,photo('photo-1527443224154-c4a3942d3acf'),'Smooth, vibrant visuals give every frame the attention it deserves.','27-inch WQHD · 180Hz · 0.5ms · AMD FreeSync'),
 make('apple-watch-s10','Apple Watch Series 10','Apple','smartwatches',42900,46900,4.7,632,photo('photo-1523275335684-37898b6baf30'),'A thinner design with powerful health insights at a glance.','42mm Jet Black aluminium · Always-On Retina · 18h battery',true),
 make('galaxy-watch7','Galaxy Watch7','Samsung','smartwatches',29999,33999,4.5,291,photo('photo-1523275335684-37898b6baf30'),'Personalised wellness insights help you make every day count.','44mm AMOLED · Galaxy AI · Sapphire crystal'),
 make('noise-colorfit','ColorFit Pro 6','Noise','smartwatches',4999,7999,4.2,872,photo('photo-1523275335684-37898b6baf30'),'A bright AMOLED display and thoughtful wellness essentials.','1.85-inch AMOLED · Bluetooth calling · 7-day battery'),
 make('anker-powercore','Anker 20000mAh Power Bank','Anker','accessories',2999,3999,4.6,1800,photo('photo-1609091839311-d5365f9ff1c5'),'Reliable, high-capacity charging for your everyday carry.','20,000mAh · 22.5W fast charge · USB-C + USB-A'),
 make('anker-735','Nano II 65W Charger','Anker','accessories',3499,4999,4.7,894,photo('photo-1603539279542-63bc9b1f996e'),'One compact charger for your laptop, phone and tablet.','65W GaN II · 2 USB-C + USB-A · Foldable plug'),
 make('samsung-t7','Samsung T7 Shield 1TB','Samsung','accessories',9999,13999,4.7,1300,photo('photo-1597872200969-2b65d56bd16b'),'Take your files with you on a fast, rugged portable SSD.','1TB · USB 3.2 Gen 2 · Up to 1050MB/s · IP65'),
 make('logitech-brio','Brio 500 Webcam','Logitech','accessories',8995,10995,4.4,320,photo('photo-1587825140708-dfaf72ae4b04'),'Look and sound your best on every video call.','1080p Full HD · Auto light correction · Built-in microphone'),
 make('ipad-air-m3','iPad Air 11-inch (M3)','Apple','tablets',59900,64900,4.8,225,photo('photo-1544244015-0df4b3ffc6b0'),'A versatile canvas for creativity and productivity, powered by M3.','11-inch Liquid Retina · Apple M3 · 128GB · Wi-Fi',true,true),
 make('galaxy-tab-s10','Galaxy Tab S10+','Samsung','tablets',90999,99999,4.6,184,photo('photo-1544244015-0df4b3ffc6b0'),'A vivid, expansive canvas for getting creative and staying organised.','12.4-inch Dynamic AMOLED 2X · 256GB · S Pen included'),
 make('ps5-slim','PlayStation 5 Slim','Sony','gaming',54990,59990,4.8,975,photo('photo-1606813907291-d86efa9b94db'),'A whole new generation of incredible PlayStation games awaits.','1TB SSD · 4K gaming · DualSense wireless controller',true),
 make('xbox-controller','Xbox Wireless Controller','Microsoft','gaming',5490,5990,4.6,1820,photo('photo-1600080972464-8e5f35f63d08'),'Play comfortably with a modern controller and textured grip.','Hybrid D-pad · Bluetooth · Up to 40-hour battery'),
 make('logitech-g435','G435 LIGHTSPEED Headset','Logitech G','gaming',6995,8995,4.4,594,photo('photo-1599669454699-248893623440'),'Lightweight, colourful wireless audio built for play anywhere.','LIGHTSPEED + Bluetooth · 18-hour battery · 165g'),
 make('canon-eos-r50','EOS R50 Mirrorless Camera','Canon','accessories',78990,84990,4.7,118,photo('photo-1516035069371-29a1b244cc32'),'A compact creative camera for bringing your next idea to life.','24.2MP APS-C · 4K 30p · RF-S 18-45mm lens'),
 make('sony-alpha-a6400','Alpha a6400 Mirrorless Camera','Sony','accessories',82990,89990,4.6,206,photo('photo-1516035069371-29a1b244cc32'),'A responsive mirrorless camera made for capturing the decisive moment.','24.2MP APS-C · 4K video · 425-point AF')
];

export const coupons = { VOLT10:{type:'percent',value:10}, FIRST15:{type:'percent',value:15}, TECH200:{type:'flat',value:200} };
export const formatPrice = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
