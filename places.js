const places = [
 {
  "id": "waikiki",
  "n": "Waikīkī Beach",
  "z": "威基基海滩",
  "c": "beach",
  "a": "near",
  "w": [
   8,
   12
  ],
  "t": [
   8,
   12
  ],
  "d": [
   30,
   120
  ],
  "p": [
   0,
   0
  ],
  "r": "sun",
  "en": "Walk the waterfront and watch the surfers before sunset. Swim near an on-duty lifeguard.",
  "zh": "沿海滩散步，日落前留点时间看冲浪。游泳选择有救生员值守的区域。",
  "url": "https://oceansafety.hawaii.gov/",
  "q": "Waikīkī Beach, Oahu, Hawaii",
  "img": "waikiki",
  "verified": true
 },
 {
  "id": "utv",
  "n": "Kualoa Ranch UTV",
  "z": "古兰尼牧场越野车",
  "c": "activity",
  "a": "east",
  "w": null,
  "t": [
   90,
   130
  ],
  "d": [
   120,
   150
  ],
  "p": [
   154.95,
   154.95
  ],
  "r": "mixed",
  "en": "Two-hour tour for 2+ guests. Drivers must be 21+ with a valid license. Book a slot and transfers ahead. Adult list price before discounts.",
  "zh": "两小时自驾团，至少两人。驾驶者须满 21 岁并带有效驾照。提前订场次和接送，按成人原价预算，优惠看日期。",
  "url": "https://booking.kualoa.com/en/products",
  "q": "Kualoa Ranch, 49-560 Kamehameha Hwy, Kaneohe, HI",
  "verified": true,
  "img": "utv"
 },
 {
  "id": "lanikai",
  "n": "Lanikai Beach",
  "z": "拉尼凯海滩",
  "c": "beach",
  "a": "kailua",
  "w": null,
  "t": [
   70,
   105
  ],
  "d": [
   60,
   120
  ],
  "p": [
   0,
   0
  ],
  "r": "sun",
  "en": "No lifeguard at Lanikai; narrow beach can get busy. For swimming, consider lifeguarded Kailua Beach instead.",
  "zh": "无救生员，沙滩较窄，旺季可能拥挤。游泳可优先考虑有救生员的 Kailua Beach。",
  "url": "https://oceansafety.hawaii.gov/",
  "q": "Lanikai Beach, Oahu, Hawaii",
  "img": "lanikai",
  "verified": true
 },
 {
  "id": "udon",
  "n": "Marugame Udon",
  "z": "丸龟制面",
  "c": "food",
  "a": "near",
  "w": [
   5,
   9
  ],
  "t": [
   5,
   9
  ],
  "d": [
   30,
   60
  ],
  "p": [
   12,
   25
  ],
  "r": "rain",
  "en": "Daily 10:00–23:00. Fresh udon with optional tempura. Try an off-peak visit.",
  "zh": "每日 10:00–23:00。现做乌冬面，天妇罗另选。避开正餐高峰。",
  "url": "https://www.marugameudon.com/locations/waikiki/",
  "q": "Marugame Udon Waikiki, 2310 Kuhio Ave, Honolulu",
  "img": "udon"
 },
 {
  "id": "diamond",
  "n": "Diamond Head",
  "z": "钻石头山",
  "c": "hike",
  "a": "city",
  "w": null,
  "t": [
   25,
   50
  ],
  "d": [
   90,
   120
  ],
  "p": [
   5,
   5
  ],
  "r": "sun",
  "en": "Nonresidents need a reservation even on foot. Normally 06:00–18:00, last entry 16:30. Allow time to walk from the bus stop.",
  "zh": "非夏威夷居民须预约，即使步行进园也要订票。通常 06:00–18:00，最后入场 16:30。公交下车后预留进园步行时间。",
  "url": "https://dlnr.hawaii.gov/dsp/parks/oahu/diamond-head-state-monument/",
  "q": "Diamond Head State Monument Visitor Center, Honolulu",
  "book": "https://gostateparks.hawaii.gov/diamondhead",
  "verified": true,
  "img": "diamond"
 },
 {
  "id": "kayak",
  "n": "Mokoliʻi kayak",
  "z": "斗笠岛皮划艇",
  "c": "water",
  "a": "east",
  "w": null,
  "t": [
   90,
   130
  ],
  "d": [
   120,
   180
  ],
  "p": [
   60,
   150
  ],
  "r": "sun",
  "en": "Map pin is the park. Verify the meeting point, return ride, weather and cost with a guide before committing.",
  "zh": "按公园定位，实际集合点请问向导。确认风浪、返程和向导费用后再决定。",
  "url": "https://oceansafety.hawaii.gov/",
  "q": "Kualoa Regional Park, 49-479 Kamehameha Highway, Hawaii",
  "img": "kayak"
 },
 {
  "id": "pillbox",
  "n": "Lanikai Pillbox Trail",
  "z": "碉堡山步道",
  "c": "hike",
  "a": "kailua",
  "w": null,
  "t": [
   70,
   105
  ],
  "d": [
   60,
   100
  ],
  "p": [
   0,
   0
  ],
  "r": "sun",
  "en": "Steep exposed sections; avoid when wet or closed. Check current trail status.",
  "zh": "部分路段陡且无遮蔽；雨后或关闭时不要去。",
  "url": "https://hawaiitrails.ehawaii.gov/trails/",
  "q": "Kaiwa Ridge Trail, Kailua, Hawaii",
  "img": "pillbox",
  "verified": true
 },
 {
  "id": "snorkel",
  "n": "Kailua / Lanikai snorkeling",
  "z": "东岸浮潜（待定）",
  "c": "water",
  "a": "kailua",
  "w": null,
  "t": [
   70,
   105
  ],
  "d": [
   60,
   120
  ],
  "p": null,
  "r": "sun",
  "en": "Ask lifeguards at Kailua Beach before entering. Rentals and guides cost extra. Skip in rough water.",
  "zh": "先到凯卢阿海滩问救生员，再决定是否下水。装备和向导另计，风浪大就取消。",
  "url": "https://oceansafety.hawaii.gov/",
  "q": "Kailua Beach Park, Hawaii",
  "img": "snorkel"
 },
 {
  "id": "hula",
  "n": "Hula Kahiko at The Royal Grove",
  "z": "传统草裙舞表演",
  "c": "event",
  "a": "near",
  "w": [
   4,
   8
  ],
  "t": [
   4,
   8
  ],
  "d": [
   60,
   60
  ],
  "r": "mixed",
  "q": "Royal Grove Royal Hawaiian Center, Honolulu, HI",
  "zh": "2026 年 11 月 21 日至 12 月 26 日，每周六 17:30–18:30。免费，提前到场，当天再看节目表。",
  "en": "Saturdays 17:30–18:30, Nov 21–Dec 26, 2026. Free. Arrive early and check the calendar that day.",
  "url": "https://www.royalhawaiiancenter.com/events",
  "p": [
   0,
   0
  ],
  "verified": true,
  "img": "hero"
 },
 {
  "id": "malasada",
  "n": "Leonard’s Bakery",
  "z": "葡式炸甜甜圈",
  "c": "food",
  "a": "city",
  "w": [
   35,
   50
  ],
  "t": [
   20,
   35
  ],
  "d": [
   15,
   30
  ],
  "r": "mixed",
  "q": "Leonard's Bakery 933 Kapahulu Ave, Honolulu, HI",
  "zh": "总店每日 05:30–19:00。原味 $2.25，夹心 $2.75，按单个计。趁热吃。",
  "en": "Main bakery daily 05:30–19:00. $2.25 plain or $2.75 filled, per piece. Best served warm.",
  "url": "https://leonardshawaii.com/menu/malasadas-and-doughnuts/",
  "p": [
   2.25,
   2.75
  ],
  "verified": true,
  "img": "malasada"
 },
 {
  "id": "bishop",
  "n": "Bishop Museum",
  "z": "毕夏普博物馆",
  "c": "culture",
  "a": "city",
  "w": null,
  "t": [
   40,
   65
  ],
  "d": [
   120,
   180
  ],
  "p": [
   33.95,
   38.95
  ],
  "r": "rain",
  "en": "Daily 09:00–17:00. Check in by 16:00. Pick a date to see the rate. Special exhibits may cost extra.",
  "zh": "每日 09:00–17:00，16:00 截止入馆。提前选日期查票价，特展可能另收费。",
  "url": "https://www.bishopmuseum.org/visit/tickets/",
  "q": "Bishop Museum, Oahu, Hawaii",
  "verified": true,
  "img": "bishop"
 },
 {
  "id": "hanauma",
  "n": "Hanauma Bay",
  "z": "恐龙湾浮潜",
  "c": "water",
  "a": "east",
  "w": null,
  "t": [
   60,
   95
  ],
  "d": [
   120,
   180
  ],
  "p": [
   25,
   25
  ],
  "r": "sun",
  "en": "Wed–Sun entry 06:45–13:30. Nonresident adult rate plus online fee. Book entry two days ahead, or up to a month ahead with transport.",
  "zh": "周三至周日 06:45–13:30 入场。非居民成人另付线上手续费。单独门票提前两天预约，含接送可提前一个月。",
  "url": "https://www.honolulu.gov/dpr/hanauma-bay-nature-preserve/",
  "q": "Hanauma Bay, Oahu, Hawaii",
  "verified": true,
  "img": "hanauma"
 },
 {
  "id": "royal",
  "n": "Royal Hawaiian Center",
  "z": "皇家夏威夷中心",
  "c": "shop",
  "a": "near",
  "w": [
   4,
   7
  ],
  "t": [
   4,
   7
  ],
  "d": [
   30,
   120
  ],
  "p": [
   0,
   0
  ],
  "r": "mixed",
  "en": "Daily 10:00–21:00. Free entry. Dining hours vary. Check The Royal Grove calendar.",
  "zh": "每日 10:00–21:00。商场可免费进入，餐厅时间各异。到 Royal Grove 看当天活动。",
  "url": "https://www.royalhawaiiancenter.com/events",
  "q": "Royal Hawaiian Center, Oahu, Hawaii",
  "img": "hero",
  "verified": true
 },
 {
  "id": "market",
  "n": "International Market Place",
  "z": "国际市场购物中心",
  "c": "shop",
  "a": "near",
  "w": [
   5,
   9
  ],
  "t": [
   5,
   9
  ],
  "d": [
   30,
   120
  ],
  "p": [
   0,
   0
  ],
  "r": "mixed",
  "en": "Take a break by the banyan tree between shops and restaurants.",
  "zh": "购物、餐饮及榕树庭院，适合灵活插入行程。",
  "url": "https://shopinternationalmarketplace.com/",
  "q": "International Market Place, Oahu, Hawaii",
  "img": "market",
  "verified": true
 },
 {
  "id": "fort",
  "n": "Fort DeRussy Beach Park",
  "z": "德鲁西堡海滩公园",
  "c": "beach",
  "a": "near",
  "w": [
   12,
   18
  ],
  "t": [
   12,
   18
  ],
  "d": [
   30,
   100
  ],
  "p": [
   0,
   0
  ],
  "r": "sun",
  "en": "Beach and green space, a convenient alternative to central Waikiki.",
  "zh": "海滩及草地，可替代中心海滩。",
  "url": "https://oceansafety.hawaii.gov/",
  "q": "Fort DeRussy Beach Park, Oahu, Hawaii",
  "img": "fort",
  "verified": true
 },
 {
  "id": "ala",
  "n": "Ala Moana Center",
  "z": "阿拉莫阿那购物中心",
  "c": "shop",
  "a": "city",
  "w": [
   28,
   38
  ],
  "t": [
   15,
   30
  ],
  "d": [
   60,
   180
  ],
  "p": [
   0,
   0
  ],
  "r": "mixed",
  "en": "Large shopping center; sheltered sections but open-air design. Good last-day option.",
  "zh": "大型购物中心，有遮蔽区但非全室内，适合最后一天。",
  "url": "https://www.alamoanacenter.com/",
  "q": "Ala Moana Center, Oahu, Hawaii",
  "img": "ala",
  "verified": true
 },
 {
  "id": "alaBeach",
  "n": "Ala Moana Beach Park",
  "z": "阿拉莫阿那海滩",
  "c": "beach",
  "a": "city",
  "w": [
   35,
   45
  ],
  "t": [
   20,
   35
  ],
  "d": [
   45,
   120
  ],
  "p": [
   0,
   0
  ],
  "r": "sun",
  "en": "Pair with Ala Moana Center. Check ocean conditions.",
  "zh": "可与购物中心组合；下水前查海况。",
  "url": "https://oceansafety.hawaii.gov/",
  "q": "Ala Moana Beach Park, Oahu, Hawaii",
  "img": "alaBeach",
  "verified": true
 },
 {
  "id": "aquarium",
  "n": "Waikīkī Aquarium",
  "z": "威基基水族馆",
  "c": "culture",
  "a": "near",
  "w": [
   30,
   40
  ],
  "t": [
   15,
   30
  ],
  "d": [
   60,
   90
  ],
  "p": [
   12,
   12
  ],
  "r": "mixed",
  "en": "Normally 09:00–16:30 for entry, closes at 17:00. Indoor and outdoor exhibits. Check holiday changes.",
  "zh": "通常 09:00–16:30 入场，17:00 闭馆。室内外都有展区，节假日查调整。",
  "url": "https://www.waikikiaquarium.org/visit/admission-information/",
  "q": "Waikīkī Aquarium, Oahu, Hawaii",
  "verified": true,
  "img": "aquarium"
 },
 {
  "id": "zoo",
  "n": "Honolulu Zoo",
  "z": "檀香山动物园",
  "c": "culture",
  "a": "near",
  "w": [
   20,
   30
  ],
  "t": [
   15,
   25
  ],
  "d": [
   90,
   150
  ],
  "p": [
   21,
   21
  ],
  "r": "sun",
  "en": "Daily 10:00–16:00. Adult rate for ages 13+. Mostly outdoors.",
  "zh": "每日 10:00–16:00。成人票适用于 13 岁及以上，户外为主。",
  "url": "https://www.honoluluzoo.org/visit/",
  "q": "Honolulu Zoo, Oahu, Hawaii",
  "verified": true,
  "img": "zoo"
 },
 {
  "id": "lights",
  "n": "Honolulu City Lights",
  "z": "圣诞灯展",
  "c": "event",
  "a": "city",
  "w": null,
  "t": [
   30,
   50
  ],
  "d": [
   45,
   100
  ],
  "p": [
   0,
   0
  ],
  "r": "mixed",
  "en": "Opens Dec 5, 2026. Grounds then open 08:00–22:00 daily during the festival. Go after dark. Check Santa’s Village dates and optional fees.",
  "zh": "2026 年 12 月 5 日开幕，之后展区每日 08:00–22:00。建议天黑后去，圣诞老人村另查场次，部分活动收费。",
  "url": "https://www.honolulucitylights.org/faq",
  "q": "Honolulu Hale, 530 S King St, Honolulu, Hawaii",
  "img": "lights",
  "verified": true
 },
 {
  "id": "palace",
  "n": "ʻIolani Palace",
  "z": "伊奥拉尼王宫",
  "c": "culture",
  "a": "city",
  "w": null,
  "t": [
   30,
   50
  ],
  "d": [
   60,
   120
  ],
  "p": [
   28,
   28
  ],
  "r": "rain",
  "en": "Audio tour starts Tue, Fri, Sat 09:00–15:30, Wed 13:00–15:00, Thu 13:00–14:00. Reserve a time in advance.",
  "zh": "语音导览周二、五、六 09:00–15:30，周三 13:00–15:00，周四 13:00–14:00。建议提前选场次。",
  "url": "https://www.iolanipalace.org/visit/tours-admission/self-led-audio-tours/",
  "q": "ʻIolani Palace, Oahu, Hawaii",
  "verified": true,
  "img": "palace"
 },
 {
  "id": "pearl",
  "n": "Pearl Harbor Visitor Center",
  "z": "珍珠港游客中心",
  "c": "culture",
  "a": "far",
  "w": null,
  "t": [
   65,
   100
  ],
  "d": [
   120,
   240
  ],
  "p": [
   0,
   0
  ],
  "r": "mixed",
  "en": "Usually 07:00–17:00. Free visitor center. Reserve the Arizona Memorial boat separately ($1 booking fee). Check bag rules.",
  "zh": "通常 07:00–17:00。游客中心免费。亚利桑那纪念馆建议另约船票，每张预约费 $1。先查行李限制。",
  "url": "https://www.nps.gov/perl/planyourvisit/index.htm",
  "q": "Pearl Harbor Visitor Center, Oahu, Hawaii",
  "book": "https://www.recreation.gov/ticket/facility/233338",
  "verified": true,
  "img": "pearl"
 },
 {
  "id": "missouri",
  "n": "USS Missouri",
  "z": "密苏里号战列舰",
  "c": "culture",
  "a": "far",
  "w": null,
  "t": [
   75,
   110
  ],
  "d": [
   90,
   150
  ],
  "p": [
   42.99,
   42.99
  ],
  "r": "mixed",
  "en": "08:00–16:00, last entry 15:00. Take the shuttle from Pearl Harbor Visitor Center. Rideshare cannot reach the ship.",
  "zh": "08:00–16:00，最晚 15:00 入场。从珍珠港游客中心换乘接驳车，网约车无法直达。",
  "url": "https://ussmissouri.org/index.php/buy-tickets",
  "q": "Pearl Harbor Visitor Center, Honolulu, Hawaii",
  "verified": true,
  "img": "missouri"
 },
 {
  "id": "kailua",
  "n": "Kailua Beach Park",
  "z": "凯卢阿海滩公园",
  "c": "beach",
  "a": "kailua",
  "w": null,
  "t": [
   65,
   95
  ],
  "d": [
   60,
   120
  ],
  "p": [
   0,
   0
  ],
  "r": "sun",
  "en": "Alternative to Lanikai with lifeguards and facilities; check conditions.",
  "zh": "拉尼凯备选，有救生员和设施；下水前查海况。",
  "url": "https://oceansafety.hawaii.gov/",
  "q": "Kailua Beach Park, Oahu, Hawaii",
  "img": "kailua",
  "verified": true
 },
 {
  "id": "vintage",
  "n": "Island Vintage Coffee",
  "z": "Island Vintage 咖啡",
  "c": "food",
  "a": "near",
  "w": [
   5,
   8
  ],
  "t": [
   5,
   8
  ],
  "d": [
   25,
   60
  ],
  "p": [
   12,
   25
  ],
  "r": "mixed",
  "en": "Royal Hawaiian Center, level 2. Daily 05:00–22:00, kitchen until 21:30. Try an açaí bowl.",
  "zh": "皇家夏威夷中心二楼，每日 05:00–22:00，厨房 21:30 收餐。试试巴西莓碗。",
  "url": "https://www.islandvintagecoffee.com/pages/locations",
  "q": "Island Vintage Coffee Royal Hawaiian Center Honolulu",
  "img": "vintage"
 },
 {
  "id": "shave",
  "n": "Island Vintage Shave Ice",
  "z": "夏威夷刨冰",
  "c": "food",
  "a": "near",
  "w": [
   5,
   9
  ],
  "t": [
   5,
   9
  ],
  "d": [
   15,
   35
  ],
  "p": [
   7,
   15
  ],
  "r": "mixed",
  "en": "Kiosk B-1 opposite The Royal Grove. Daily 10:00–22:00.",
  "zh": "Royal Grove 对面 B-1 号亭，每日 10:00–22:00。",
  "url": "https://www.islandvintagecoffee.com/pages/locations",
  "q": "Island Vintage Shave Ice Royal Hawaiian Center Honolulu",
  "img": "ice"
 },
 {
  "id": "heavenly",
  "n": "Heavenly Island Lifestyle",
  "z": "夏威夷风早午餐",
  "c": "food",
  "a": "near",
  "w": [
   4,
   8
  ],
  "t": [
   4,
   8
  ],
  "d": [
   40,
   75
  ],
  "p": [
   18,
   35
  ],
  "r": "mixed",
  "en": "Breakfast and lunch 07:00–14:00. Try loco moco. Confirm dinner hours with the restaurant.",
  "zh": "早餐和午餐 07:00–14:00，试试 Loco Moco。晚餐时间请向店方确认。",
  "url": "https://www.heavenly-waikiki.com/",
  "q": "Heavenly Island Lifestyle, Oahu, Hawaii",
  "img": "heavenly"
 },
 {
  "id": "ando",
  "n": "Yakitori Ando",
  "z": "安藤烧鸟",
  "c": "food",
  "a": "city",
  "w": null,
  "t": [
   25,
   45
  ],
  "d": [
   60,
   120
  ],
  "p": [
   40,
   90
  ],
  "r": "rain",
  "en": "Yakitori spot. Check current hours, address and reservations before traveling. Meal estimate only.",
  "zh": "烧鸟小店。出发前先确认营业、地址和订位，餐费仅为估算。",
  "url": "",
  "q": "Yakitori Ando, 1215 Center St #200, Honolulu, HI 96816",
  "img": "ando"
 },
 {
  "id": "poke",
  "n": "Maguro Spot",
  "z": "金枪鱼 Poke",
  "c": "food",
  "a": "near",
  "w": [
   10,
   15
  ],
  "t": [
   10,
   15
  ],
  "d": [
   25,
   45
  ],
  "p": [
   12,
   25
  ],
  "r": "rain",
  "en": "Build-your-own poke bowl; suggested alternative, verify menu.",
  "zh": "自选生鱼饭；新增推荐，核对菜单。",
  "url": "",
  "q": "Maguro Spot, 2441 Kuhio Ave, Honolulu",
  "img": "poke"
 },
 {
  "id": "shrimp",
  "n": "Five Star Shrimp",
  "z": "蒜蓉虾饭",
  "c": "food",
  "a": "near",
  "w": [
   5,
   10
  ],
  "t": [
   5,
   10
  ],
  "d": [
   25,
   50
  ],
  "p": [
   15,
   25
  ],
  "r": "mixed",
  "en": "Search current location and hours before going; estimated meal cost.",
  "zh": "先确认现有店址和营业时间；餐费估算。",
  "url": "",
  "q": "Five Star Shrimp Waikiki Hawaii",
  "img": "shrimp"
 },
 {
  "id": "bagel",
  "n": "Ube bagel / bakery search",
  "z": "紫薯贝果（待选）",
  "c": "food",
  "a": "near",
  "w": null,
  "t": null,
  "d": [
   20,
   50
  ],
  "p": [
   6,
   18
  ],
  "r": "rain",
  "en": "Search target, not a confirmed vendor. Find nearby and confirm availability.",
  "zh": "搜索项，不是已确认商家；查找附近店铺及是否有货。",
  "url": "",
  "q": "ube bagel near Waikiki Honolulu",
  "img": "bagel"
 },
 {
  "id": "skewer",
  "n": "Skewers / kushiyaki search",
  "z": "串烧（待选）",
  "c": "food",
  "a": "city",
  "w": null,
  "t": null,
  "d": [
   45,
   90
  ],
  "p": [
   20,
   45
  ],
  "r": "rain",
  "en": "Search by cuisine. Pick a restaurant before checking directions and bookings.",
  "zh": "按品类搜索，选定店铺后再查路线和订位。",
  "url": "",
  "q": "skewers kushiyaki Honolulu Hawaii",
  "img": "skewer"
 },
 {
  "id": "whale",
  "n": "Whale watching from Waikiki",
  "z": "威基基出海观鲸",
  "c": "water",
  "a": "near",
  "w": null,
  "t": [
   15,
   35
  ],
  "d": [
   120,
   180
  ],
  "p": [
   70,
   150
  ],
  "r": "sun",
  "en": "Seasonal opportunity; exact departure pier, age rules, sea conditions and availability depend on operator.",
  "zh": "冬季有机会；码头、年龄要求、海况及余票取决于运营商。",
  "url": "https://www.gohawaii.com/islands/oahu/things-to-do",
  "q": "Waikiki whale watching tours Honolulu",
  "img": "whale"
 },
 {
  "id": "movie",
  "n": "Consolidated Theatres Ward",
  "z": "Ward 电影院",
  "c": "culture",
  "a": "city",
  "w": null,
  "t": [
   20,
   40
  ],
  "d": [
   120,
   210
  ],
  "p": [
   15,
   25
  ],
  "r": "rain",
  "en": "Rainy-day option; check movie release, showtimes and tickets.",
  "zh": "雨天备选；核对电影上映及场次。",
  "url": "https://www.consolidatedtheatres.com/",
  "q": "Consolidated Theatres Ward with TITAN LUXE, Honolulu",
  "img": "movie"
 },
 {
  "id": "armymuseum",
  "n": "U.S. Army Museum of Hawaiʻi",
  "z": "夏威夷陆军博物馆",
  "c": "culture",
  "a": "near",
  "w": [
   12,
   18
  ],
  "t": [
   12,
   18
  ],
  "d": [
   45,
   90
  ],
  "p": [
   0,
   0
  ],
  "r": "rain",
  "en": "Free, Tue–Sat 10:00–17:00. Closed on federal holidays and Tuesdays following a Monday holiday.",
  "zh": "周二至周六 10:00–17:00，免费。联邦假日及周一假日的次日闭馆。",
  "url": "https://www.hiarmymuseumsoc.org/",
  "q": "U.S. Army Museum of Hawaiʻi, Oahu, Hawaii",
  "img": "armymuseum",
  "verified": true
 },
 {
  "id": "kapiolani",
  "n": "Kapiʻolani Park",
  "z": "卡皮奥拉尼公园",
  "c": "beach",
  "a": "near",
  "w": [
   25,
   35
  ],
  "t": [
   15,
   25
  ],
  "d": [
   30,
   90
  ],
  "p": [
   0,
   0
  ],
  "r": "sun",
  "en": "Relaxed park walk near aquarium and zoo.",
  "zh": "水族馆和动物园附近，适合散步。",
  "url": "https://www.gohawaii.com/islands/oahu",
  "q": "Kapiʻolani Park, Oahu, Hawaii",
  "img": "kapiolani",
  "verified": true
 },
 {
  "id": "art",
  "n": "Honolulu Museum of Art",
  "z": "檀香山艺术博物馆",
  "c": "culture",
  "a": "city",
  "w": null,
  "t": [
   25,
   45
  ],
  "d": [
   90,
   150
  ],
  "r": "rain",
  "q": "Honolulu Museum of Art, Honolulu, HI",
  "zh": "周三、四、六、日 10:00–18:00，周五至 21:00。周一、二闭馆。节假日或包场先看公告。",
  "en": "Wed, Thu, Sat, Sun 10:00–18:00. Fri until 21:00. Closed Mon–Tue. Check holiday and private closures.",
  "url": "https://www.honolulumuseum.org/visit-homa-ntwf",
  "p": [
   25,
   25
  ],
  "verified": true,
  "img": "art"
 },
 {
  "id": "falls",
  "n": "Mānoa Falls Trail",
  "z": "马诺阿瀑布步道",
  "c": "hike",
  "a": "city",
  "w": null,
  "t": [
   45,
   75
  ],
  "d": [
   90,
   130
  ],
  "r": "sun",
  "q": "Manoa Falls Trailhead, Honolulu, HI",
  "zh": "仅在白天且步道开放时前往。雨后泥滑，避开暴雨，出发前查州步道公告。公交后还需步行。",
  "en": "Allow a walk from the bus. Go in daylight only if open. Avoid heavy rain and slippery conditions. Check state trail notices.",
  "url": "https://hawaiitrails.ehawaii.gov/trails/",
  "p": [
   0,
   0
  ],
  "verified": true,
  "img": "falls"
 }
];
